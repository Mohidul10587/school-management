import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { ParentFees } from "@/components/fees/parent-fees"

export default function ParentFeesPage() {
  return (
    <DashboardLayout role="parent">
      <ParentFees />
    </DashboardLayout>
  )
}
