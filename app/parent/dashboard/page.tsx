import { AuthGuard } from "@/components/auth/auth-guard"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { ParentSidebar } from "@/components/layout/parent-sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Calendar, BarChart3, DollarSign, AlertTriangle, CheckCircle } from "lucide-react"

export default function ParentDashboardPage() {
  return (
    <AuthGuard allowedRoles={["parent"]}>
      <DashboardLayout sidebar={<ParentSidebar />} title="অভিভাবক ড্যাশবোর্ড" userRole="parent">
        <div className="space-y-6">
          {/* Welcome Section */}
          <div className="rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 p-6 text-white">
            <h2 className="text-2xl font-bold mb-2">স্বাগতম, অভিভাবক!</h2>
            <p className="text-purple-100">আপনার সন্তানের শিক্ষার অগ্রগতি দেখুন</p>
          </div>

          {/* Children Overview */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">সন্তান</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">২</div>
                <p className="text-xs text-muted-foreground">এই স্কুলে অধ্যয়নরত</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">গড় উপস্থিতি</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">৯৪%</div>
                <p className="text-xs text-muted-foreground">এই মাসে</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">গড় নম্বর</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">৮৮%</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+৩%</span> গত মাসের তুলনায়
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">বকেয়া ফি</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">৳০</div>
                <p className="text-xs text-muted-foreground">সব পেমেন্ট আপডেট</p>
              </CardContent>
            </Card>
          </div>

          {/* Children Details & Recent Activities */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>সন্তানদের তথ্য</CardTitle>
                <CardDescription>আপনার সন্তানদের বর্তমান অবস্থা</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/20">
                    <Users className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">রাহুল আহমেদ</p>
                    <p className="text-xs text-muted-foreground">ক্লাস ১০ (ক) | রোল: ২০২৪০০১</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-green-600">৯২%</p>
                    <p className="text-xs text-muted-foreground">উপস্থিতি</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-purple-100 dark:bg-purple-900/20">
                    <Users className="h-5 w-5 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">ফাতিমা আহমেদ</p>
                    <p className="text-xs text-muted-foreground">ক্লাস ৮ (খ) | রোল: ২০২৪০৮৫</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-green-600">৯৬%</p>
                    <p className="text-xs text-muted-foreground">উপস্থিতি</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>সাম্প্রতিক কার্যক্রম</CardTitle>
                <CardDescription>আপনার সন্তানদের সাম্প্রতিক কার্যক্রম</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">পরীক্ষার ফলাফল প্রকাশ</p>
                    <p className="text-xs text-muted-foreground">রাহুল - গণিত: A+, পদার্থ: A</p>
                  </div>
                  <span className="text-xs text-muted-foreground">২ ঘন্টা আগে</span>
                </div>
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-4 w-4 text-orange-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">অ্যাসাইনমেন্ট জমা</p>
                    <p className="text-xs text-muted-foreground">ফাতিমা - ইংরেজি রচনা বাকি</p>
                  </div>
                  <span className="text-xs text-muted-foreground">৪ ঘন্টা আগে</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">ফি পেমেন্ট সম্পন্ন</p>
                    <p className="text-xs text-muted-foreground">জানুয়ারি মাসের ফি পরিশোধিত</p>
                  </div>
                  <span className="text-xs text-muted-foreground">গতকাল</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
