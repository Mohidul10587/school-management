import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { StudentFees } from "@/components/fees/student-fees"

export default function StudentFeesPage() {
  return (
    <DashboardLayout role="student">
      <StudentFees />
    </DashboardLayout>
  )
}
