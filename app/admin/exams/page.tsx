import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { ExamManagement } from "@/components/exams/exam-management"

export default function AdminExamsPage() {
  return (
    <DashboardLayout role="admin">
      <ExamManagement />
    </DashboardLayout>
  )
}
