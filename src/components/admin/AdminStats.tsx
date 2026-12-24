
import { Users, Calendar, UserCheck, Clock } from "lucide-react";
import { Card, CardContent } from "../ui/card";

interface AdminStatsProps {
  totalDoctors: number;
  activeDoctors: number;
  totalAppointments: number;
  completedAppointments: number;
}

function AdminStats({
  activeDoctors,
  totalDoctors,
  completedAppointments,
  totalAppointments,
}: AdminStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4 mb-8 sm:mb-12">
      <Card className="border-2 hover:border-primary/30 transition-all duration-300">
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="size-10 sm:size-12 shrink-0 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center text-primary">
              <Users className="size-5 sm:size-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">{totalDoctors}</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Total Doctors</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 hover:border-primary/30 transition-all duration-300">
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="size-10 sm:size-12 shrink-0 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center text-primary">
              <UserCheck className="size-5 sm:size-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">{activeDoctors}</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Active Doctors</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 hover:border-primary/30 transition-all duration-300">
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="size-10 sm:size-12 shrink-0 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center text-primary">
              <Calendar className="size-5 sm:size-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">{totalAppointments}</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Appointments</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 hover:border-primary/30 transition-all duration-300">
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="size-10 sm:size-12 shrink-0 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center text-primary">
              <Clock className="size-5 sm:size-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">{completedAppointments}</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Completed</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
export default AdminStats;