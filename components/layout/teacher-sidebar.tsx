"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { BookOpen, Calendar, FileText, Users, BarChart3, MessageSquare, Home, ClipboardList } from "lucide-react"

const navigation = [
  { name: "ড্যাশবোর্ড", href: "/teacher/dashboard", icon: Home },
  { name: "আমার ক্লাস", href: "/teacher/classes", icon: BookOpen },
  { name: "উপস্থিতি", href: "/teacher/attendance", icon: Calendar },
  { name: "পরীক্ষা", href: "/teacher/exams", icon: FileText },
  { name: "ফলাফল", href: "/teacher/results", icon: BarChart3 },
  { name: "অ্যাসাইনমেন্ট", href: "/teacher/assignments", icon: ClipboardList },
  { name: "ছাত্র তালিকা", href: "/teacher/students", icon: Users },
  { name: "বার্তা", href: "/teacher/messages", icon: MessageSquare },
]

export function TeacherSidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col bg-green-50 dark:bg-green-950/20">
      {/* Logo/Brand */}
      <div className="flex h-16 items-center border-b px-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-green-600 flex items-center justify-center">
            <BookOpen className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold">শিক্ষক প্যানেল</p>
            <p className="text-xs text-muted-foreground">Teacher Panel</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.name} href={item.href}>
              <Button
                variant={isActive ? "default" : "ghost"}
                className={cn("w-full justify-start gap-2", isActive && "bg-green-600 text-white hover:bg-green-700")}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Button>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
