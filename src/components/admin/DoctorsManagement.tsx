import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { EditIcon, MailIcon, PhoneIcon, PlusIcon, StethoscopeIcon } from "lucide-react";
import { Button } from "../ui/button";
import Image from "next/image";
import { Badge } from "../ui/badge";
import { useGetDoctors } from "@/src/hooks/use-doctors";
import { Doctor } from "@/src/generated/prisma/browser";
import AddDoctorDialog from "./AddDoctorDialog";
import EditDoctorDialog from "./EditDoctorDialog";

function DoctorsManagement() {
  const { data: doctors = [] } = useGetDoctors();

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const handleEditDoctor = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsEditDialogOpen(true);
  };

  const handleCloseEditDialog = () => {
    setIsEditDialogOpen(false);
    setSelectedDoctor(null);
  };

  return (
    <>
      <Card className="mb-8 sm:mb-12">
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <StethoscopeIcon className="size-5 text-primary" />
              Doctors Management
            </CardTitle>
            <CardDescription>Manage and oversee all doctors in your practice</CardDescription>
          </div>

          <Button
            onClick={() => setIsAddDialogOpen(true)}
            className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/100 sm:w-auto"
          >
            <PlusIcon className="mr-2 size-4" />
            Add Doctor
          </Button>
        </CardHeader>

        <CardContent>
          {doctors.length === 0 && (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No doctors yet. Add your first doctor to start taking bookings.
            </p>
          )}

          <div className="space-y-3 sm:space-y-4">
            {doctors.map((doctor) => (
              <div
                key={doctor.id}
                className="flex flex-col gap-4 rounded-xl border border-border/50 bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <Image
                    src={doctor.imageUrl}
                    alt={doctor.name}
                    width={48}
                    height={48}
                    className="size-12 shrink-0 rounded-full object-cover ring-2 ring-background"
                  />

                  <div className="min-w-0">
                    <div className="truncate font-semibold">{doctor.name}</div>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                      <span className="truncate">{doctor.specialty}</span>
                      <span className="rounded bg-muted px-2 py-0.5 text-xs">
                        {doctor.gender === "MALE" ? "Male" : "Female"}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-col gap-1 text-xs text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-4">
                      <span className="flex min-w-0 items-center gap-1">
                        <MailIcon className="size-3 shrink-0" />
                        <span className="truncate">{doctor.email}</span>
                      </span>
                      {doctor.phone && (
                        <span className="flex items-center gap-1">
                          <PhoneIcon className="size-3 shrink-0" />
                          {doctor.phone}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-border/50 pt-3 sm:justify-end sm:border-0 sm:pt-0">
                  <div className="flex items-center gap-3">
                    <div className="text-center">
                      <div className="font-semibold text-primary">{doctor.appointmentCount}</div>
                      <div className="text-xs text-muted-foreground">Appointments</div>
                    </div>

                    {doctor.isActive ? (
                      <Badge className="bg-green-500/15 text-green-500 hover:bg-green-500/15">
                        Active
                      </Badge>
                    ) : (
                      <Badge variant="secondary">Inactive</Badge>
                    )}
                  </div>

                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8 px-3"
                    onClick={() => handleEditDoctor(doctor)}
                  >
                    <EditIcon className="mr-1 size-4" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AddDoctorDialog isOpen={isAddDialogOpen} onClose={() => setIsAddDialogOpen(false)} />

      <EditDoctorDialog
        key={selectedDoctor?.id} // advanced react
        isOpen={isEditDialogOpen}
        onClose={handleCloseEditDialog}
        doctor={selectedDoctor}
      />
    </>
  );
}
export default DoctorsManagement;