import { AuthGuard } from "@/components/auth/auth-guard"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { StudentSidebar } from "@/components/layout/student-sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Calendar, FileText, BarChart3, Clock, AlertCircle } from "lucide-react"

export default function StudentDashboardPage() {
  return (
    <AuthGuard allowedRoles={["student"]}>
      <DashboardLayout sidebar={<StudentSidebar />} title="ছাত্র ড্যাশবোর্ড" userRole="student">
        <div className="space-y-6">
          {/* Welcome Section */}
          <div className="rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
            <h2 className="text-2xl font-bold mb-2">স্বাগতম, ছাত্র!</h2>
            <p className="text-blue-100">রোল নম্বর: ২০২৪০০১ | ক্লাস: ১০ (ক)</p>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">মোট বিষয়</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">৮</div>
                <p className="text-xs text-muted-foreground">সব বিষয় চালু</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">উপস্থিতি</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">৯২%</div>
                <p className="text-xs text-muted-foreground">এই মাসে</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">পরীক্ষা</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">৩</div>
                <p className="text-xs text-muted-foreground">আসছে সপ্তাহে</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">গড় নম্বর</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">৮৫%</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+৫%</span> গত মাসের তুলনায়
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Today's Schedule & Assignments */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>আজকের ক্লাস</CardTitle>
                <CardDescription>আজকের সময়সূচী</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-green-100 dark:bg-green-900/20">
                    <Clock className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">গণিত</p>
                    <p className="text-xs text-muted-foreground">সকাল ৯:০০ - ৯:৪৫</p>
                  </div>
                  <span className="text-xs text-green-600 font-medium">সম্পন্ন</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900/20">
                    <Clock className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">পদার্থবিজ্ঞান</p>
                    <p className="text-xs text-muted-foreground">সকাল ১০:০০ - ১০:৪৫</p>
                  </div>
                  <span className="text-xs text-blue-600 font-medium">চলমান</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-gray-100 dark:bg-gray-900/20">
                    <Clock className="h-4 w-4 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">রসায়ন</p>
                    <p className="text-xs text-muted-foreground">দুপুর ১২:০০ - ১২:৪৫</p>
                  </div>
                  <span className="text-xs text-gray-600 font-medium">আসছে</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>পেন্ডিং অ্যাসাইনমেন্ট</CardTitle>
                <CardDescription>জমা দেওয়ার বাকি কাজ</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-red-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">গণিত - অধ্যায় ৭</p>
                    <p className="text-xs text-muted-foreground">জমা দেওয়ার শেষ তারিখ: আগামীকাল</p>
                  </div>
                  <AlertCircle className="h-4 w-4 text-red-500" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-orange-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">ইংরেজি - রচনা</p>
                    <p className="text-xs text-muted-foreground">জমা দেওয়ার শেষ তারিখ: ৩ দিন বাকি</p>
                  </div>
                  <Clock className="h-4 w-4 text-orange-500" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">পদার্থবিজ্ঞান - ল্যাব রিপোর্ট</p>
                    <p className="text-xs text-muted-foreground">জমা দেওয়ার শেষ তারিখ: ১ সপ্তাহ বাকি</p>
                  </div>
                  <Clock className="h-4 w-4 text-green-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
