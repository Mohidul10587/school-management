import { AuthGuard } from "@/components/auth/auth-guard"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { AdminSidebar } from "@/components/layout/admin-sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, GraduationCap, BookOpen, DollarSign, TrendingUp, Calendar } from "lucide-react"

export default function AdminDashboardPage() {
  return (
    <AuthGuard allowedRoles={["admin"]}>
      <DashboardLayout sidebar={<AdminSidebar />} title="প্রশাসনিক ড্যাশবোর্ড" userRole="admin">
        <div className="space-y-6">
          {/* Welcome Section */}
          <div className="rounded-lg bg-gradient-to-r from-red-500 to-red-600 p-6 text-white">
            <h2 className="text-2xl font-bold mb-2">স্বাগতম, প্রশাসক!</h2>
            <p className="text-red-100">আজকের তারিখ: {new Date().toLocaleDateString("bn-BD")}</p>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">মোট ছাত্র</CardTitle>
                <GraduationCap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">১,২৩৪</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+২০</span> গত মাসের তুলনায়
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">মোট শিক্ষক</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">৮৫</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+৩</span> গত মাসের তুলনায়
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">মোট ক্লাস</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">৪৫</div>
                <p className="text-xs text-muted-foreground">১০টি বিভাগে বিভক্ত</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">মাসিক আয়</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">৳৫,৬৭,৮৯০</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+১২%</span> গত মাসের তুলনায়
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activities & Quick Actions */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>সাম্প্রতিক কার্যক্রম</CardTitle>
                <CardDescription>আজকের গুরুত্বপূর্ণ ঘটনাসমূহ</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">নতুন ছাত্র ভর্তি</p>
                    <p className="text-xs text-muted-foreground">৫ জন নতুন ছাত্র ভর্তি হয়েছে</p>
                  </div>
                  <span className="text-xs text-muted-foreground">২ ঘন্টা আগে</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-blue-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">পরীক্ষার ফলাফল প্রকাশ</p>
                    <p className="text-xs text-muted-foreground">ক্লাস ১০ এর ফলাফল প্রকাশিত</p>
                  </div>
                  <span className="text-xs text-muted-foreground">৪ ঘন্টা আগে</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-orange-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">ফি পেমেন্ট</p>
                    <p className="text-xs text-muted-foreground">৫০ জন ছাত্রের ফি পেমেন্ট সম্পন্ন</p>
                  </div>
                  <span className="text-xs text-muted-foreground">৬ ঘন্টা আগে</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>দ্রুত কার্যক্রম</CardTitle>
                <CardDescription>প্রয়োজনীয় কাজসমূহ</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium">আজকের উপস্থিতি</span>
                  </div>
                  <span className="text-sm text-green-600 font-medium">৯২%</span>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">পেন্ডিং ভর্তি</span>
                  </div>
                  <span className="text-sm text-orange-600 font-medium">১৫টি</span>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <DollarSign className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium">বকেয়া ফি</span>
                  </div>
                  <span className="text-sm text-red-600 font-medium">৳২৫,০০০</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
