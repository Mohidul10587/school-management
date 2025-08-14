import { LoginForm } from "@/components/auth/login-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "lucide-react"
import Link from "next/link"

export default function ParentLoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-4">
            ← মূল পাতায় ফিরুন
          </Link>
          <div className="mx-auto mb-4 p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full w-fit">
            <Calendar className="h-8 w-8 text-purple-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">অভিভাবক প্রবেশ</h1>
          <p className="text-gray-600 dark:text-gray-400">Parent Login</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>প্রবেশ করুন</CardTitle>
            <CardDescription>আপনার অভিভাবক অ্যাকাউন্টে প্রবেশ করুন</CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm role="parent" redirectTo="/parent/dashboard" />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
