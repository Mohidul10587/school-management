import { LoginForm } from "@/components/auth/login-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen } from "lucide-react"
import Link from "next/link"

export default function TeacherLoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 mb-4">
            ← মূল পাতায় ফিরুন
          </Link>
          <div className="mx-auto mb-4 p-3 bg-green-100 dark:bg-green-900/20 rounded-full w-fit">
            <BookOpen className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">শিক্ষক প্রবেশ</h1>
          <p className="text-gray-600 dark:text-gray-400">Teacher Login</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>প্রবেশ করুন</CardTitle>
            <CardDescription>আপনার শিক্ষক অ্যাকাউন্টে প্রবেশ করুন</CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm role="teacher" redirectTo="/teacher/dashboard" />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
