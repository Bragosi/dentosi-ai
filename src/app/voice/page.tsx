
import Navbar from "@/src/components/Navbar";
import FeatureCards from "@/src/components/voice/FeatureCards";
import ProPlanRequired from "@/src/components/voice/ProPlanRequired";
import VapiWidget from "@/src/components/voice/VapiWidget";
import WelcomeSection from "@/src/components/voice/WelcomeSection";
import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";

// Reads the Clerk session (plan check), so it must render inside <Suspense>.
async function VoiceGate() {
  const { has } = await auth();

  const hasProPlan = has({ plan: "ai_basic" }) || has({ plan: "ai_pro" });

  if (!hasProPlan) return <ProPlanRequired />;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-8">
        <WelcomeSection />
        <FeatureCards />
      </div>

      <VapiWidget />
    </div>
  );
}

function VoicePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-muted-foreground">
          Loading voice assistant…
        </div>
      }
    >
      <VoiceGate />
    </Suspense>
  );
}

export default VoicePage;