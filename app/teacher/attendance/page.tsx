import { AuthGuard } from "@/components/auth/auth-guard"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { TeacherSidebar } from "@/components/layout/teacher-sidebar"
import { AttendanceMarking } from "@/components/attendance/attendance-marking"

export default function TeacherAttendancePage() {
  return (
    <AuthGuard allowedRoles={["teacher"]}>
      <DashboardLayout sidebar={<TeacherSidebar />} title="উপস্থিতি নেওয়া" userRole="teacher">
        <AttendanceMarking />
      </DashboardLayout>
    </AuthGuard>
  )
}
