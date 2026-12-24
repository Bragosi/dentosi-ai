"use server";

import { currentUser } from "@clerk/nextjs/server";
import { prisma } from "../prisma";
import { fieldsFromClerkUser, upsertUserFromClerk } from "../clerk-user-sync";

/**
 * Fallback sync, run from <UserSync /> on page load. The Clerk webhook
 * (src/app/api/webhooks/clerk/route.ts) is the primary sync; this covers the moment
 * right after sign-up before the webhook has arrived. It only creates the user when
 * missing (profile updates come from the webhook) and shares the webhook's mapping,
 * so both always store the same primary email/phone.
 */
export async function syncUser() {
  try {
    const user = await currentUser();
    if (!user) return;

    const existingUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (existingUser) return existingUser;

    // Upsert rather than create: if the webhook lands at the same moment, this
    // becomes a no-op update instead of a duplicate-key error.
    await upsertUserFromClerk(fieldsFromClerkUser(user));
    return await prisma.user.findUnique({ where: { clerkId: user.id } });
  } catch (error) {
    console.error("Error in syncUser server action", error);
  }
}
