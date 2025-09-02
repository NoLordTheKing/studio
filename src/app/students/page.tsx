"use client";

import { StudentForm } from "@/components/students/student-form";
import { StudentList } from "@/components/students/student-list";
import { UserNav } from "@/components/user-nav";
import { students as initialStudents, type Student } from "@/lib/data";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";
import { UploadRecordsModal } from "@/components/modals/upload-records-modal";

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [isUploadModalOpen, setUploadModalOpen] = useState(false);

  const handleAddStudent = (newStudent: Omit<Student, 'id' | 'avatar'> & { avatar: File | null }) => {
    const studentWithAvatar = {
      ...newStudent,
      id: (students.length + 1).toString(),
      avatar: newStudent.avatar ? URL.createObjectURL(newStudent.avatar) : `https://picsum.photos/seed/${students.length + 1}/100`,
    };
    setStudents([studentWithAvatar, ...students]);
  };

  const handleDeleteStudent = (studentId: string) => {
    setStudents(students.filter(s => s.id !== studentId));
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/95 backdrop-blur-sm px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
        <div className="flex-1">
          <h1 className="text-2xl font-semibold">Students</h1>
          <p className="text-sm text-muted-foreground">Manage student information.</p>
        </div>
        <div className="flex items-center gap-2 ml-auto">
           <Button variant="outline" onClick={() => setUploadModalOpen(true)}>
            <Upload className="mr-2 h-4 w-4" />
            Import Students
          </Button>
          <UserNav />
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <StudentForm onAddStudent={handleAddStudent} />
          </div>
          <div className="lg:col-span-2">
            <StudentList students={students} onDelete={handleDeleteStudent} />
          </div>
        </div>
      </main>
      <UploadRecordsModal isOpen={isUploadModalOpen} onOpenChange={setUploadModalOpen} title="Import Student Details" description="Upload a CSV file with student data. Make sure it includes columns for photo URLs." />
    </div>
  )
}
