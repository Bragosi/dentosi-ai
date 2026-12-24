import { Suspense } from "react";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import AdminDashboardClient from "./AdminDashboardClient";
import { isAdminUser } from "@/src/lib/admin";

// Reads the Clerk session at request time, so it must render inside <Suspense>
// (Cache Components can't prerender request-bound data into the static shell).
async function AdminGate() {
  const user = await currentUser();

  // user is not logged in
  if (!user) redirect("/");

  // user is not the admin
  if (!isAdminUser(user)) redirect("/dashboard");

  return <AdminDashboardClient />;
}

function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-muted-foreground">
          Loading admin dashboard…
        </div>
      }
    >
      <AdminGate />
    </Suspense>
  );
}

export default AdminPage;
