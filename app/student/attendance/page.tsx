import { AuthGuard } from "@/components/auth/auth-guard"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { StudentSidebar } from "@/components/layout/student-sidebar"
import { StudentAttendanceView } from "@/components/attendance/student-attendance-view"

export default function StudentAttendancePage() {
  return (
    <AuthGuard allowedRoles={["student"]}>
      <DashboardLayout sidebar={<StudentSidebar />} title="আমার উপস্থিতি" userRole="student">
        <StudentAttendanceView />
      </DashboardLayout>
    </AuthGuard>
  )
}
