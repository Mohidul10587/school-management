import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { StudentResults } from "@/components/exams/student-results"

export default function StudentResultsPage() {
  return (
    <DashboardLayout role="student">
      <StudentResults />
    </DashboardLayout>
  )
}
