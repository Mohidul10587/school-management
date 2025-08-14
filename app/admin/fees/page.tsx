import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { FeeManagement } from "@/components/fees/fee-management"

export default function AdminFeesPage() {
  return (
    <DashboardLayout role="admin">
      <FeeManagement />
    </DashboardLayout>
  )
}
