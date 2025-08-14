import { AuthGuard } from "@/components/auth/auth-guard"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { AdminSidebar } from "@/components/layout/admin-sidebar"
import { SubjectManagement } from "@/components/academic/subject-management"

export default function AdminSubjectsPage() {
  return (
    <AuthGuard allowedRoles={["admin"]}>
      <DashboardLayout sidebar={<AdminSidebar />} title="বিষয় ব্যবস্থাপনা" userRole="admin">
        <SubjectManagement />
      </DashboardLayout>
    </AuthGuard>
  )
}
