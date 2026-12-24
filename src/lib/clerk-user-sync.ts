import "server-only";
import type { WebhookEvent } from "@clerk/nextjs/webhooks";
import { currentUser, type User as ClerkUser } from "@clerk/nextjs/server";
import { prisma } from "./prisma";

/** The user payload of `user.created` / `user.updated` webhook events. */
type WebhookUser = Extract<WebhookEvent, { type: "user.created" | "user.updated" }>["data"];

/**
 * Shared Clerk → database user sync, used by both the Clerk webhook
 * (src/app/api/webhooks/clerk/route.ts) and the `syncUser()` server action, so the
 * two can never map a user differently.
 */

/** The fields of our `User` model that come from Clerk. */
export type ClerkUserFields = {
  clerkId: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  phone: string | null;
};

/** Thrown when Clerk's data can't be stored (e.g. no email). Retrying won't help. */
export class UserSyncDataError extends Error {}

// Deleted users are anonymized, not removed — see anonymizeDeletedUser().
const DELETED_EMAIL_DOMAIN = "deleted.dentosi.invalid";
const isAnonymizedEmail = (email: string) => email.endsWith(`@${DELETED_EMAIL_DOMAIN}`);

/** Maps a webhook payload (`user.created` / `user.updated`), which uses snake_case. */
export function fieldsFromWebhookUser(data: WebhookUser): ClerkUserFields {
  const primaryEmail =
    data.email_addresses.find((e) => e.id === data.primary_email_address_id) ??
    data.email_addresses[0];
  const primaryPhone =
    data.phone_numbers.find((p) => p.id === data.primary_phone_number_id) ??
    data.phone_numbers[0];

  if (!primaryEmail) {
    throw new UserSyncDataError(`Clerk user ${data.id} has no email address`);
  }

  return {
    clerkId: data.id,
    email: primaryEmail.email_address,
    firstName: data.first_name,
    lastName: data.last_name,
    phone: primaryPhone?.phone_number ?? null,
  };
}

/** Maps the `currentUser()` object (camelCase), used by `syncUser()`. */
export function fieldsFromClerkUser(user: ClerkUser): ClerkUserFields {
  const email = user.primaryEmailAddress?.emailAddress ?? user.emailAddresses[0]?.emailAddress;
  if (!email) throw new UserSyncDataError(`Clerk user ${user.id} has no email address`);

  return {
    clerkId: user.id,
    email,
    firstName: user.firstName,
    lastName: user.lastName,
    phone: user.primaryPhoneNumber?.phoneNumber ?? user.phoneNumbers[0]?.phoneNumber ?? null,
  };
}

function isUniqueConstraintError(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && error.code === "P2002";
}

export type UpsertResult =
  | { status: "upserted"; userId: string }
  | { status: "skipped_deleted" };

/**
 * Creates or updates the user keyed by `clerkId`. Idempotent: replaying the same
 * event (Clerk retries) or receiving `user.updated` before `user.created` is safe.
 */
export async function upsertUserFromClerk(fields: ClerkUserFields): Promise<UpsertResult> {
  const { clerkId, ...profile } = fields;

  // A late retry of an old created/updated event must not resurrect a deleted user.
  const existing = await prisma.user.findUnique({
    where: { clerkId },
    select: { id: true, email: true },
  });
  if (existing && isAnonymizedEmail(existing.email)) return { status: "skipped_deleted" };

  const upsert = () =>
    prisma.user.upsert({
      where: { clerkId },
      create: { clerkId, ...profile },
      update: profile,
      select: { id: true },
    });

  try {
    const user = await upsert();
    return { status: "upserted", userId: user.id };
  } catch (error) {
    if (!isUniqueConstraintError(error)) throw error;

    // Two unique fields can collide: clerkId or email. Prisma's driver adapter doesn't
    // always say which, so check. If the row now exists, another writer (syncUser or a
    // parallel delivery) created it in between — retry once and it becomes an update.
    const createdMeanwhile = await prisma.user.findUnique({ where: { clerkId }, select: { id: true } });
    if (createdMeanwhile) {
      const user = await upsert();
      return { status: "upserted", userId: user.id };
    }

    // Otherwise the email belongs to a different database user (e.g. created under
    // another Clerk instance). Don't silently merge accounts — surface it.
    throw new UserSyncDataError(
      `Email ${profile.email} already belongs to another user (Clerk user ${clerkId} not synced)`
    );
  }
}

/**
 * Returns the database user for a signed-in Clerk user, creating it on the spot if it
 * doesn't exist yet. A brand-new account can render its first page before the
 * `user.created` webhook (or the client-side <UserSync />) has run, so server code
 * that needs the row must not assume it's there. Safe to call concurrently: parallel
 * calls race into upsertUserFromClerk(), which turns the loser into an update.
 */
export async function getOrCreateDbUser(clerkId: string) {
  const existing = await prisma.user.findUnique({ where: { clerkId } });
  if (existing) return existing;

  const clerkUser = await currentUser();
  if (!clerkUser || clerkUser.id !== clerkId) return null;

  await upsertUserFromClerk(fieldsFromClerkUser(clerkUser));
  console.log(`[user-sync] created missing db user for Clerk user ${clerkId} on first request`);
  return prisma.user.findUnique({ where: { clerkId } });
}

/**
 * Handles `user.deleted`. Appointments reference users with `onDelete: Cascade`, so a
 * hard delete would silently erase the patient's appointment history (and change the
 * admin stats). Instead the row is kept for its appointments and stripped of personal
 * data. The email is replaced so it is freed for a future sign-up (it's @unique).
 * Idempotent: returns 0 if the user was never synced or is already anonymized.
 */
export async function anonymizeDeletedUser(clerkId: string) {
  const { count } = await prisma.user.updateMany({
    where: { clerkId, NOT: { email: { endsWith: `@${DELETED_EMAIL_DOMAIN}` } } },
    data: {
      email: `deleted-${clerkId}@${DELETED_EMAIL_DOMAIN}`,
      firstName: "Deleted",
      lastName: "user",
      phone: null,
    },
  });
  return count;
}
