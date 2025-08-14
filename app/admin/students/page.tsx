import { AuthGuard } from "@/components/auth/auth-guard"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { AdminSidebar } from "@/components/layout/admin-sidebar"
import { StudentManagement } from "@/components/academic/student-management"

export default function AdminStudentsPage() {
  return (
    <AuthGuard allowedRoles={["admin"]}>
      <DashboardLayout sidebar={<AdminSidebar />} title="ছাত্র ব্যবস্থাপনা" userRole="admin">
        <StudentManagement />
      </DashboardLayout>
    </AuthGuard>
  )
}
