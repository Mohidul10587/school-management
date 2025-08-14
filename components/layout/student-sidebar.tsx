"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  GraduationCap,
  Calendar,
  FileText,
  BarChart3,
  BookOpen,
  ClipboardList,
  MessageSquare,
  Home,
  Library,
} from "lucide-react"

const navigation = [
  { name: "ড্যাশবোর্ড", href: "/student/dashboard", icon: Home },
  { name: "আমার ক্লাস", href: "/student/classes", icon: BookOpen },
  { name: "উপস্থিতি", href: "/student/attendance", icon: Calendar },
  { name: "পরীক্ষা", href: "/student/exams", icon: FileText },
  { name: "ফলাফল", href: "/student/results", icon: BarChart3 },
  { name: "অ্যাসাইনমেন্ট", href: "/student/assignments", icon: ClipboardList },
  { name: "লাইব্রেরি", href: "/student/library", icon: Library },
  { name: "বার্তা", href: "/student/messages", icon: MessageSquare },
]

export function StudentSidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col bg-blue-50 dark:bg-blue-950/20">
      {/* Logo/Brand */}
      <div className="flex h-16 items-center border-b px-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-blue-600 flex items-center justify-center">
            <GraduationCap className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold">ছাত্র প্যানেল</p>
            <p className="text-xs text-muted-foreground">Student Panel</p>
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
                className={cn("w-full justify-start gap-2", isActive && "bg-blue-600 text-white hover:bg-blue-700")}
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
