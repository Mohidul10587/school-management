import { AuthGuard } from "@/components/auth/auth-guard"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { AdminSidebar } from "@/components/layout/admin-sidebar"
import { ClassManagement } from "@/components/academic/class-management"

export default function AdminClassesPage() {
  return (
    <AuthGuard allowedRoles={["admin"]}>
      <DashboardLayout sidebar={<AdminSidebar />} title="ক্লাস ব্যবস্থাপনা" userRole="admin">
        <ClassManagement />
      </DashboardLayout>
    </AuthGuard>
  )
}
