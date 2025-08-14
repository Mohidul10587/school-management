import { LoginForm } from "@/components/auth/login-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap } from "lucide-react"
import Link from "next/link"

export default function StudentLoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4">
            ← মূল পাতায় ফিরুন
          </Link>
          <div className="mx-auto mb-4 p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full w-fit">
            <GraduationCap className="h-8 w-8 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">ছাত্র প্রবেশ</h1>
          <p className="text-gray-600 dark:text-gray-400">Student Login</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>প্রবেশ করুন</CardTitle>
            <CardDescription>আপনার ছাত্র অ্যাকাউন্টে প্রবেশ করুন</CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm role="student" redirectTo="/student/dashboard" />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
