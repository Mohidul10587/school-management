import { AuthGuard } from "@/components/auth/auth-guard"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { AdminSidebar } from "@/components/layout/admin-sidebar"
import { AttendanceOverview } from "@/components/attendance/attendance-overview"

export default function AdminAttendancePage() {
  return (
    <AuthGuard allowedRoles={["admin"]}>
      <DashboardLayout sidebar={<AdminSidebar />} title="উপস্থিতি ব্যবস্থাপনা" userRole="admin">
        <AttendanceOverview />
      </DashboardLayout>
    </AuthGuard>
  )
}
