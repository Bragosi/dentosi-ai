
import Navbar from "@/src/components/Navbar";
import { PricingTable } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import { CrownIcon } from "lucide-react";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import PageHero from "@/src/components/PageHero";

// Reads the Clerk session, so it must sit inside <Suspense> (cacheComponents).
async function RequireSignedIn() {
  const user = await currentUser();
  if (!user) redirect("/");
  return null;
}

function ProPage() {
  return (
    <>
      <Suspense fallback={null}>
        <RequireSignedIn />
      </Suspense>

      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-12">
        <PageHero
          badge="Upgrade to Pro"
          title="Unlock Premium AI Dental Care"
          description="Get unlimited AI consultations, advanced features, and priority support to take your dental health to the next level."
          visual={<CrownIcon className="size-14 text-primary" />}
        />

        {/* PRICING SECTION */}
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold">Choose Your Plan</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Select the perfect plan for your dental care needs. All plans include secure access
              and bank-level encryption.
            </p>
          </div>

          <PricingTable />
        </div>
      </div>
    </>
  );
}

export default ProPage;