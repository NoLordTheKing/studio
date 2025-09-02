import { StudentForm } from "@/components/students/student-form";
import { StudentList } from "@/components/students/student-list";
import { UserNav } from "@/components/user-nav";
import { students } from "@/lib/data";

export default function StudentsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/95 backdrop-blur-sm px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
        <div className="flex-1">
          <h1 className="text-2xl font-semibold">Students</h1>
          <p className="text-sm text-muted-foreground">Manage student information.</p>
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <UserNav />
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <StudentForm />
          </div>
          <div className="lg:col-span-2">
            <StudentList students={students} />
          </div>
        </div>
      </main>
    </div>
  )
}
