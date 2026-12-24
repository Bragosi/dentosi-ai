
import { currentUser } from "@clerk/nextjs/server";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { BrainIcon, MessageSquareIcon } from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";
import { buttonVariants } from "../ui/button";
import { getUserAppointmentStats } from "@/src/lib/actions/appointments";

async function DentalHealthOverview() {
  const appointmentStats = await getUserAppointmentStats();
  const user = await currentUser();

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BrainIcon className="size-5 text-primary" />
          Your Dental Health
        </CardTitle>
        <CardDescription>Keep track of your dental care journey</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6">
          <div className="text-center px-2 py-3 sm:p-4 bg-muted/30 rounded-xl">
            <div className="text-lg sm:text-2xl font-bold text-primary mb-1">
              {appointmentStats.completedAppointments}
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground">Completed Visits</div>
          </div>
          <div className="text-center px-2 py-3 sm:p-4 bg-muted/30 rounded-xl">
            <div className="text-lg sm:text-2xl font-bold text-primary mb-1">
              {appointmentStats.totalAppointments}
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground">Total Appointments</div>
          </div>
          <div className="text-center px-2 py-3 sm:p-4 bg-muted/30 rounded-xl">
            <div className="text-lg sm:text-2xl font-bold text-primary mb-1">
              {user?.createdAt ? format(new Date(user.createdAt), "MMM yyyy") : "—"}
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground">Member Since</div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-linear-to-r from-primary/10 to-primary/5 rounded-xl border border-primary/20">
          <div className="flex items-start gap-3">
            <div className="hidden sm:flex size-10 bg-primary/20 rounded-lg items-center justify-center shrink-0">
              <MessageSquareIcon className="size-5 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold text-primary mb-1">Ready to get started?</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Book your first appointment or try our AI voice assistant for instant dental advice.
              </p>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/voice"
                  className={buttonVariants({
                    size: "sm",
                    className: "bg-primary hover:bg-primary/90",
                  })}
                >
                  Try AI Assistant
                </Link>
                <Link
                  href="/appointments"
                  className={buttonVariants({ size: "sm", variant: "outline" })}
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default DentalHealthOverview;