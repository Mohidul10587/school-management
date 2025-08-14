import { AuthGuard } from "@/components/auth/auth-guard"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { ParentSidebar } from "@/components/layout/parent-sidebar"
import { ParentAttendanceView } from "@/components/attendance/parent-attendance-view"

export default function ParentAttendancePage() {
  return (
    <AuthGuard allowedRoles={["parent"]}>
      <DashboardLayout sidebar={<ParentSidebar />} title="সন্তানের উপস্থিতি" userRole="parent">
        <ParentAttendanceView />
      </DashboardLayout>
    </AuthGuard>
  )
}
