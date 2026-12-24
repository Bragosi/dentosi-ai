import { verifyWebhook } from "@clerk/nextjs/webhooks";
import { NextResponse, type NextRequest } from "next/server";
import {
  anonymizeDeletedUser,
  fieldsFromWebhookUser,
  upsertUserFromClerk,
  UserSyncDataError,
} from "@/src/lib/clerk-user-sync";

/**
 * Clerk → database user sync.
 *
 * Security comes from the signature check: `verifyWebhook` validates the request's
 * signature headers against CLERK_WEBHOOK_SIGNING_SECRET and rejects anything unsigned,
 * tampered with or replayed. The route is reachable without a Clerk session because
 * src/proxy.ts runs clerkMiddleware() without route protection.
 *
 * Status codes matter: any non-2xx makes Clerk retry the delivery with backoff, and
 * repeated failures show up in the Clerk Dashboard where they can be replayed.
 */
export async function POST(request: NextRequest) {
  // 1. Verify the signature before trusting anything in the body.
  let event;
  try {
    event = await verifyWebhook(request);
  } catch (error) {
    console.warn("[clerk-webhook] Signature verification failed:", (error as Error).message);
    return NextResponse.json({ error: "Invalid webhook signature" }, { status: 400 });
  }

  const deliveryId = request.headers.get("svix-id") ?? request.headers.get("webhook-id");
  const log = (message: string) =>
    console.log(`[clerk-webhook] ${event.type} ${deliveryId ?? ""} ${message}`.trim());

  // 2. Handle the event.
  try {
    switch (event.type) {
      case "user.created":
      case "user.updated": {
        const result = await upsertUserFromClerk(fieldsFromWebhookUser(event.data));
        if (result.status === "skipped_deleted") {
          log(`ignored for deleted user ${event.data.id}`);
        } else {
          log(`synced Clerk user ${event.data.id} → db user ${result.userId}`);
        }
        return NextResponse.json({ received: true, ...result });
      }

      case "user.deleted": {
        const clerkId = event.data.id;
        if (!clerkId) {
          log("payload had no user id — nothing to do");
          return NextResponse.json({ received: true, status: "ignored" });
        }
        const count = await anonymizeDeletedUser(clerkId);
        log(
          count > 0
            ? `anonymized db user for Clerk user ${clerkId} (appointments kept)`
            : `no active db user for Clerk user ${clerkId} — already handled or never synced`
        );
        return NextResponse.json({ received: true, status: count > 0 ? "anonymized" : "noop" });
      }

      default:
        // Other event types selected in the Dashboard are acknowledged so Clerk doesn't retry.
        log("ignored (unhandled event type)");
        return NextResponse.json({ received: true, status: "ignored" });
    }
  } catch (error) {
    if (error instanceof UserSyncDataError) {
      // Bad/conflicting data: needs a human. 422 marks the delivery failed in the Dashboard.
      console.error(`[clerk-webhook] ${event.type} ${deliveryId ?? ""} data error:`, error.message);
      return NextResponse.json({ error: error.message }, { status: 422 });
    }

    // Database/network failures: 500 so Clerk retries later.
    console.error(`[clerk-webhook] ${event.type} ${deliveryId ?? ""} failed:`, error);
    return NextResponse.json({ error: "Failed to process webhook" }, { status: 500 });
  }
}
