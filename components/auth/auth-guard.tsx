"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"

interface AuthGuardProps {
  children: React.ReactNode
  allowedRoles: ("admin" | "teacher" | "student" | "parent")[]
  redirectTo?: string
}

export function AuthGuard({ children, allowedRoles, redirectTo = "/" }: AuthGuardProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthorized, setIsAuthorized] = useState(false)

  useEffect(() => {
    const checkAuth = () => {
      try {
        const userStr = localStorage.getItem("user")
        if (!userStr) {
          router.push(redirectTo)
          return
        }

        const user = JSON.parse(userStr)
        if (!allowedRoles.includes(user.role)) {
          router.push(redirectTo)
          return
        }

        setIsAuthorized(true)
      } catch (error) {
        router.push(redirectTo)
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [router, allowedRoles, redirectTo])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>লোড হচ্ছে...</p>
        </div>
      </div>
    )
  }

  if (!isAuthorized) {
    return null
  }

  return <>{children}</>
}
