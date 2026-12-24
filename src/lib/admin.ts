import "server-only";
import { currentUser } from "@clerk/nextjs/server";

type ClerkUser = NonNullable<Awaited<ReturnType<typeof currentUser>>>;

/** True when this Clerk user is the admin (one of their emails matches ADMIN_EMAIL). */
export function isAdminUser(user: ClerkUser | null | undefined) {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!user || !adminEmail) return false;

  return user.emailAddresses.some(
    (email) => email.emailAddress.trim().toLowerCase() === adminEmail
  );
}

/** Throws unless the signed-in user is the admin. */
export async function requireAdmin() {
  const user = await currentUser();
  if (!isAdminUser(user)) throw new Error("Unauthorized");
  return user!;
}
