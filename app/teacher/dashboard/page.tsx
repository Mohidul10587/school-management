import { AuthGuard } from "@/components/auth/auth-guard"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { TeacherSidebar } from "@/components/layout/teacher-sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Users, Calendar, FileText, Clock, CheckCircle } from "lucide-react"

export default function TeacherDashboardPage() {
  return (
    <AuthGuard allowedRoles={["teacher"]}>
      <DashboardLayout sidebar={<TeacherSidebar />} title="শিক্ষক ড্যাশবোর্ড" userRole="teacher">
        <div className="space-y-6">
          {/* Welcome Section */}
          <div className="rounded-lg bg-gradient-to-r from-green-500 to-green-600 p-6 text-white">
            <h2 className="text-2xl font-bold mb-2">স্বাগতম, শিক্ষক!</h2>
            <p className="text-green-100">আজকের তারিখ: {new Date().toLocaleDateString("bn-BD")}</p>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">আমার ক্লাস</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">৫</div>
                <p className="text-xs text-muted-foreground">৩টি বিষয়ে পাঠদান</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">মোট ছাত্র</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">১৮৫</div>
                <p className="text-xs text-muted-foreground">সব ক্লাস মিলিয়ে</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">আজকের ক্লাস</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">৪</div>
                <p className="text-xs text-muted-foreground">২টি সম্পন্ন, ২টি বাকি</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">পেন্ডিং কাজ</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">৮</div>
                <p className="text-xs text-muted-foreground">খাতা দেখা ও মূল্যায়ন</p>
              </CardContent>
            </Card>
          </div>

          {/* Today's Schedule & Recent Activities */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>আজকের সময়সূচী</CardTitle>
                <CardDescription>আজকের ক্লাস ও কার্যক্রম</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-green-100 dark:bg-green-900/20">
                    <Clock className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">গণিত - ক্লাস ১০ (ক)</p>
                    <p className="text-xs text-muted-foreground">সকাল ৯:০০ - ৯:৪৫</p>
                  </div>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-green-100 dark:bg-green-900/20">
                    <Clock className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">পদার্থবিজ্ঞান - ক্লাস ৯ (খ)</p>
                    <p className="text-xs text-muted-foreground">সকাল ১০:০০ - ১০:৪৫</p>
                  </div>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900/20">
                    <Clock className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">গণিত - ক্লাস ৮ (গ)</p>
                    <p className="text-xs text-muted-foreground">দুপুর ১২:০০ - ১২:৪৫</p>
                  </div>
                  <span className="text-xs text-blue-600 font-medium">আসছে</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>সাম্প্রতিক কার্যক্রম</CardTitle>
                <CardDescription>আপনার সাম্প্রতিক কাজসমূহ</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">উপস্থিতি নেওয়া হয়েছে</p>
                    <p className="text-xs text-muted-foreground">ক্লাস ১০ (ক) - গণিত</p>
                  </div>
                  <span className="text-xs text-muted-foreground">১ ঘন্টা আগে</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-blue-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">অ্যাসাইনমেন্ট দেওয়া হয়েছে</p>
                    <p className="text-xs text-muted-foreground">পদার্থবিজ্ঞান - অধ্যায় ৫</p>
                  </div>
                  <span className="text-xs text-muted-foreground">৩ ঘন্টা আগে</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-orange-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">পরীক্ষার খাতা মূল্যায়ন</p>
                    <p className="text-xs text-muted-foreground">২৫টি খাতা সম্পন্ন</p>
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
