"use client";

import { attendanceOverviewData, attendanceRecords } from "@/lib/data";
import { Bell, Camera, QrCode, TriangleAlert, Upload } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";
import { UserNav } from "../user-nav";
import { FacialRecognitionModal } from "../modals/facial-recognition-modal";
import { QrCodeModal } from "../modals/qr-code-modal";
import { UploadRecordsModal } from "../modals/upload-records-modal";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { generateAbsenceAlert } from "@/ai/flows/automated-absence-alerts";
import StatCard from "./stat-card";
import AttendanceOverviewChart from "./attendance-overview-chart";
import RecentAttendanceTable from "./recent-attendance-table";

export function DashboardContent() {
  const [isFacialRecModalOpen, setFacialRecModalOpen] = useState(false);
  const [isQrCodeModalOpen, setQrCodeModalOpen] = useState(false);
  const [isUploadModalOpen, setUploadModalOpen] = useState(false);
  const [isAbsenceAlertOpen, setAbsenceAlertOpen] = useState(false);
  const [absenceAlertResult, setAbsenceAlertResult] = useState<{
    alertMessage: string;
    requiresAction: boolean;
  } | null>(null);
  const [isAlertLoading, setAlertLoading] = useState(false);

  const { toast } = useToast();

  const handleAbsenceCheck = async () => {
    setAlertLoading(true);
    try {
      const result = await generateAbsenceAlert({
        studentName: "Noah Williams",
        attendanceRecords: "2024-07-22: Absent, 2024-07-21: Absent, 2024-07-20: Absent, 2024-07-19: Present",
        absenceThreshold: 2,
      });
      setAbsenceAlertResult(result);
      setAbsenceAlertOpen(true);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to check for absence alerts.",
      });
    } finally {
      setAlertLoading(false);
    }
  };

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const presentToday = attendanceRecords.filter(r => r.date === '2024-07-22' && r.status === 'Present').length;
  const absentToday = attendanceRecords.filter(r => r.date === '2024-07-22' && r.status === 'Absent').length;
  const lateToday = attendanceRecords.filter(r => r.date === '2024-07-22' && r.status === 'Late').length;

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/95 backdrop-blur-sm px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
        <div className="flex-1">
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">{today}</p>
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <Button variant="outline" size="icon">
            <Bell className="h-4 w-4" />
          </Button>
          <UserNav />
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Present Today" value={presentToday.toString()} />
          <StatCard title="Absent Today" value={absentToday.toString()} />
          <StatCard title="Late Comers" value={lateToday.toString()} />
          <StatCard
            title="Absence Alerts"
            value="Check"
            icon={<TriangleAlert className="text-destructive" />}
            onActionClick={handleAbsenceCheck}
            isLoading={isAlertLoading}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
          <div className="lg:col-span-4">
            <AttendanceOverviewChart data={attendanceOverviewData} />
          </div>
          <div className="lg:col-span-3 flex flex-col gap-4">
            <div className="flex flex-col rounded-xl border bg-card text-card-foreground shadow p-6 gap-4">
              <h3 className="font-semibold tracking-tight">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-4">
                <Button onClick={() => setFacialRecModalOpen(true)}><Camera />Mark Attendance</Button>
                <Button onClick={() => setQrCodeModalOpen(true)} variant="secondary"><QrCode />QR Code</Button>
                <Button onClick={() => setUploadModalOpen(true)} variant="secondary" className="col-span-2"><Upload />Import Records</Button>
              </div>
            </div>
            <RecentAttendanceTable records={attendanceRecords.slice(0, 3)} />
          </div>
        </div>
      </main>

      <FacialRecognitionModal isOpen={isFacialRecModalOpen} onOpenChange={setFacialRecModalOpen} />
      <QrCodeModal isOpen={isQrCodeModalOpen} onOpenChange={setQrCodeModalOpen} />
      <UploadRecordsModal isOpen={isUploadModalOpen} onOpenChange={setUploadModalOpen} />

      <AlertDialog open={isAbsenceAlertOpen} onOpenChange={setAbsenceAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {absenceAlertResult?.requiresAction ? "Irregular Attendance Detected" : "Attendance Patterns Normal"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {absenceAlertResult?.alertMessage}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>OK</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
