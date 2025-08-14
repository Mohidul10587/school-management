"use client"

import type { User } from "@/lib/types"

export interface AuthUser {
  role: "admin" | "teacher" | "student" | "parent"
  email: string
  name?: string
  id?: string
}

export function getCurrentUser(): AuthUser | null {
  if (typeof window === "undefined") return null

  try {
    const userStr = localStorage.getItem("user")
    if (!userStr) return null

    return JSON.parse(userStr) as AuthUser
  } catch (error) {
    return null
  }
}

export function isAuthenticated(): boolean {
  return getCurrentUser() !== null
}

export function hasRole(requiredRole: string): boolean {
  const user = getCurrentUser()
  return user?.role === requiredRole
}

export function hasAnyRole(requiredRoles: string[]): boolean {
  const user = getCurrentUser()
  return user ? requiredRoles.includes(user.role) : false
}

export function logout(): void {
  localStorage.removeItem("user")
  window.location.href = "/"
}

// Mock authentication functions (replace with real API calls)
export async function loginUser(email: string, password: string, role: string): Promise<AuthUser> {
  // TODO: Replace with actual API call
  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password, role }),
  })

  if (!response.ok) {
    throw new Error("Login failed")
  }

  const user = await response.json()
  localStorage.setItem("user", JSON.stringify(user))
  return user
}

export async function registerUser(userData: Partial<User>): Promise<AuthUser> {
  // TODO: Replace with actual API call
  const response = await fetch("/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  })

  if (!response.ok) {
    throw new Error("Registration failed")
  }

  return response.json()
}
