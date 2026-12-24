import { Suspense } from "react";
import ActivityOverview from "@/src/components/dashboard/ActivityOverview";
import MainActions from "@/src/components/dashboard/MainActions";
import Navbar from "@/src/components/Navbar";
import WelcomeSection from "@/src/components/dashboard/WelcomeSection";
import { Skeleton } from "@/src/components/ui/skeleton";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

// Reads the Clerk session, so it must sit inside <Suspense> (cacheComponents).
async function RequireSignedIn() {
  const user = await currentUser();
  if (!user) redirect("/");
  return null;
}

function DashboardPage() {
  return (
    <>
      <Suspense fallback={null}>
        <RequireSignedIn />
      </Suspense>

      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-12">
        {/* reads the Clerk session, so it streams in behind a boundary */}
        <Suspense fallback={<Skeleton className="h-36 sm:h-44 rounded-2xl sm:rounded-3xl mb-8 sm:mb-12" />}>
          <WelcomeSection />
        </Suspense>

        {/* static, prerendered into the shell */}
        <MainActions />

        <ActivityOverview />
      </div>
    </>
  );
}
export default DashboardPage;
