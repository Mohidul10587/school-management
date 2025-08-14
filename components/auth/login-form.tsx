"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { validateEmail } from "@/lib/utils"
import type { LoginForm as LoginFormType } from "@/lib/types"

interface LoginFormProps {
  role: "admin" | "teacher" | "student" | "parent"
  redirectTo: string
}

export function LoginForm({ role, redirectTo }: LoginFormProps) {
  const router = useRouter()
  const [formData, setFormData] = useState<LoginFormType>({
    email: "",
    password: "",
    role,
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Validation
    if (!formData.email || !formData.password) {
      setError("সব ক্ষেত্র পূরণ করুন")
      setIsLoading(false)
      return
    }

    if (!validateEmail(formData.email)) {
      setError("সঠিক ইমেইল ঠিকানা দিন")
      setIsLoading(false)
      return
    }

    if (formData.password.length < 6) {
      setError("পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে")
      setIsLoading(false)
      return
    }

    try {
      // TODO: Implement actual authentication API call
      // For now, simulate login with demo credentials
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Demo credentials for testing
      const demoCredentials = {
        admin: { email: "admin@school.com", password: "admin123" },
        teacher: { email: "teacher@school.com", password: "teacher123" },
        student: { email: "student@school.com", password: "student123" },
        parent: { email: "parent@school.com", password: "parent123" },
      }

      const demo = demoCredentials[role]
      if (formData.email === demo.email && formData.password === demo.password) {
        // Store user session (temporary - replace with proper auth)
        localStorage.setItem("user", JSON.stringify({ role, email: formData.email }))
        router.push(redirectTo)
      } else {
        setError("ভুল ইমেইল বা পাসওয়ার্ড")
      }
    } catch (err) {
      setError("লগইনে সমস্যা হয়েছে। আবার চেষ্টা করুন।")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: keyof LoginFormType, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (error) setError("")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-2">
        <Label htmlFor="email">ইমেইল ঠিকানা</Label>
        <Input
          id="email"
          type="email"
          placeholder="আপনার ইমেইল দিন"
          value={formData.email}
          onChange={(e) => handleInputChange("email", e.target.value)}
          disabled={isLoading}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">পাসওয়ার্ড</Label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="আপনার পাসওয়ার্ড দিন"
            value={formData.password}
            onChange={(e) => handleInputChange("password", e.target.value)}
            disabled={isLoading}
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
            onClick={() => setShowPassword(!showPassword)}
            disabled={isLoading}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            প্রবেশ করা হচ্ছে...
          </>
        ) : (
          "প্রবেশ করুন"
        )}
      </Button>

      {/* Demo credentials info */}
      <div className="mt-4 p-3 bg-muted rounded-lg text-sm">
        <p className="font-medium mb-1">ডেমো অ্যাকাউন্ট:</p>
        <p>ইমেইল: {role}@school.com</p>
        <p>পাসওয়ার্ড: {role}123</p>
      </div>
    </form>
  )
}
