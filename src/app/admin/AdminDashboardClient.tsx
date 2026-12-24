"use client";


import AdminStats from "@/src/components/admin/AdminStats";
import DoctorsManagement from "@/src/components/admin/DoctorsManagement";
import Navbar from "@/src/components/Navbar";
import { useGetDoctors } from "@/src/hooks/use-doctors";
import { useGetAppointments } from "@/src/hooks/use-appointments";
import { useUser } from "@clerk/nextjs";
import { SettingsIcon } from "lucide-react";
import RecentAppointments from "@/src/components/admin/RecentAppointment";
import PageHero from "@/src/components/PageHero";

function AdminDashboardClient() {
  const { user } = useUser();
  const { data: doctors = [], isLoading: doctorsLoading } = useGetDoctors();
  const { data: appointments = [], isLoading: appointmentsLoading } = useGetAppointments();

  // calculate stats from real data
  const stats = {
    totalDoctors: doctors.length,
    activeDoctors: doctors.filter((doc) => doc.isActive).length,
    totalAppointments: appointments.length,
    completedAppointments: appointments.filter((app) => app.status === "COMPLETED").length,
  };

  if (doctorsLoading || appointmentsLoading) return <LoadingUI />;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-12">
        {/* ADMIN WELCOME SECTION */}
        <PageHero
          badge="Admin Dashboard"
          title={<>Welcome back, {user?.firstName || "Admin"}!</>}
          description="Manage doctors, oversee appointments, and monitor your dental practice performance."
          visual={<SettingsIcon className="size-14 text-primary" />}
        />

        <AdminStats
          totalDoctors={stats.totalDoctors}
          activeDoctors={stats.activeDoctors}
          totalAppointments={stats.totalAppointments}
          completedAppointments={stats.completedAppointments}
        />

        <DoctorsManagement />

        <RecentAppointments />
      </div>
    </div>
  );
}

export default AdminDashboardClient;

function LoadingUI() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-12">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading dashboard...</p>
          </div>
        </div>
      </div>
    </div>
  );
}