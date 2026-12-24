import { clerkMiddleware } from "@clerk/nextjs/server";

// No routes are protected here, so /api/webhooks/clerk is reachable by Clerk's servers
// (they have no session). If you add auth.protect() later, keep that path public —
// the webhook is secured by its signature (verifyWebhook), not by a session.
export default clerkMiddleware();

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/__clerk/:path*",
    "/(api|trpc)(.*)",
  ],
};
