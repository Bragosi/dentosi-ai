import { Badge } from "../ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Calendar } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Button } from "../ui/button";
import { useGetAppointments, useUpdateAppointmentStatus } from "@/src/hooks/use-appointments";

function RecentAppointments() {
  const { data: appointments = [] } = useGetAppointments();
  const updateAppointmentMutation = useUpdateAppointmentStatus();

  const handleToggleAppointmentStatus = (appointmentId: string) => {
    const appointment = appointments.find((apt) => apt.id === appointmentId);

    const newStatus = appointment?.status === "CONFIRMED" ? "COMPLETED" : "CONFIRMED";

    updateAppointmentMutation.mutate({ id: appointmentId, status: newStatus });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return <Badge className="bg-blue-500/15 text-blue-400 hover:bg-blue-500/25">Confirmed</Badge>;
      case "COMPLETED":
        return <Badge className="bg-green-500/15 text-green-500 hover:bg-green-500/25">Completed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          Recent Appointments
        </CardTitle>
        <CardDescription>Monitor and manage all patient appointments</CardDescription>
      </CardHeader>

      <CardContent>
        {appointments.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">No appointments yet.</p>
        )}

        {/* MOBILE: stacked cards */}
        <div className="space-y-3 md:hidden">
          {appointments.map((appointment) => (
            <div key={appointment.id} className="space-y-3 rounded-xl border bg-muted/30 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate font-medium">{appointment.patientName}</div>
                  <div className="truncate text-xs text-muted-foreground">
                    {appointment.patientEmail}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleAppointmentStatus(appointment.id)}
                  className="shrink-0"
                  aria-label="Toggle appointment status"
                >
                  {getStatusBadge(appointment.status)}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <div className="text-xs text-muted-foreground">Doctor</div>
                  <div className="truncate font-medium">{appointment.doctorName}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Date & Time</div>
                  <div className="font-medium">
                    {new Date(appointment.date).toLocaleDateString()} · {appointment.time}
                  </div>
                </div>
                {appointment.reason && (
                  <div className="col-span-2">
                    <div className="text-xs text-muted-foreground">Reason</div>
                    <div>{appointment.reason}</div>
                  </div>
                )}
              </div>
            </div>
          ))}
          {appointments.length > 0 && (
            <p className="text-center text-xs text-muted-foreground">Tap a status to toggle it</p>
          )}
        </div>

        {/* TABLET & DESKTOP: table */}
        <div className={appointments.length === 0 ? "hidden" : "hidden rounded-lg border md:block"}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {appointments.map((appointment) => (
                <TableRow key={appointment.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{appointment.patientName}</div>
                      <div className="text-sm text-muted-foreground">
                        {appointment.patientEmail}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{appointment.doctorName}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">
                        {new Date(appointment.date).toLocaleDateString()}
                      </div>
                      <div className="text-sm text-muted-foreground">{appointment.time}</div>
                    </div>
                  </TableCell>
                  <TableCell>{appointment.reason}</TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleToggleAppointmentStatus(appointment.id)}
                      className="h-6 px-2"
                    >
                      {getStatusBadge(appointment.status)}
                    </Button>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="text-xs text-muted-foreground">Click status to toggle</div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

export default RecentAppointments;