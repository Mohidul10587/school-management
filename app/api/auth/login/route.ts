import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password, role } = await request.json()

    // TODO: Replace with actual database authentication
    // This is a mock implementation for demo purposes
    const demoCredentials = {
      admin: { email: "admin@school.com", password: "admin123", name: "প্রশাসক" },
      teacher: { email: "teacher@school.com", password: "teacher123", name: "শিক্ষক" },
      student: { email: "student@school.com", password: "student123", name: "ছাত্র" },
      parent: { email: "parent@school.com", password: "parent123", name: "অভিভাবক" },
    }

    const demo = demoCredentials[role as keyof typeof demoCredentials]

    if (!demo || email !== demo.email || password !== demo.password) {
      return NextResponse.json({ success: false, message: "Invalid credentials" }, { status: 401 })
    }

    // Return user data (excluding password)
    const user = {
      id: `${role}_001`,
      email: demo.email,
      name: demo.name,
      role,
    }

    return NextResponse.json({
      success: true,
      user,
      message: "Login successful",
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 })
  }
}
