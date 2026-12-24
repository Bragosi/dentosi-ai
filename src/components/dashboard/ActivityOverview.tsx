import { Suspense } from "react";
import DentalHealthOverview from "./DentalHealthOverview";
import NextAppointment from "./NextAppointment";
import { Skeleton } from "../ui/skeleton";

function ActivityOverview() {
  return (
    <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
      {/* each card reads the session + database, so each streams in independently */}
      <Suspense fallback={<Skeleton className="lg:col-span-2 h-80 rounded-xl" />}>
        <DentalHealthOverview />
      </Suspense>
      <Suspense fallback={<Skeleton className="h-80 rounded-xl" />}>
        <NextAppointment />
      </Suspense>
    </div>
  );
}
export default ActivityOverview;
