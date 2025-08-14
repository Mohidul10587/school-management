import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { ResultEntry } from "@/components/exams/result-entry"

export default function TeacherResultsPage() {
  return (
    <DashboardLayout role="teacher">
      <ResultEntry />
    </DashboardLayout>
  )
}
