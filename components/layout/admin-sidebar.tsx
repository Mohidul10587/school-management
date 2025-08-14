"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Users,
  BookOpen,
  GraduationCap,
  Calendar,
  FileText,
  DollarSign,
  Library,
  Bell,
  Settings,
  BarChart3,
  Home,
} from "lucide-react"

const navigation = [
  { name: "ড্যাশবোর্ড", href: "/admin/dashboard", icon: Home },
  { name: "ছাত্র ব্যবস্থাপনা", href: "/admin/students", icon: GraduationCap },
  { name: "শিক্ষক ব্যবস্থাপনা", href: "/admin/teachers", icon: Users },
  { name: "ক্লাস ব্যবস্থাপনা", href: "/admin/classes", icon: BookOpen },
  { name: "বিষয় ব্যবস্থাপনা", href: "/admin/subjects", icon: FileText },
  { name: "উপস্থিতি", href: "/admin/attendance", icon: Calendar },
  { name: "পরীক্ষা ব্যবস্থাপনা", href: "/admin/exams", icon: FileText },
  { name: "ফলাফল", href: "/admin/results", icon: BarChart3 },
  { name: "ফি ব্যবস্থাপনা", href: "/admin/fees", icon: DollarSign },
  { name: "লাইব্রেরি", href: "/admin/library", icon: Library },
  { name: "নোটিশ", href: "/admin/notices", icon: Bell },
  { name: "সেটিংস", href: "/admin/settings", icon: Settings },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col bg-red-50 dark:bg-red-950/20">
      {/* Logo/Brand */}
      <div className="flex h-16 items-center border-b px-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-red-600 flex items-center justify-center">
            <Users className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold">প্রশাসনিক প্যানেল</p>
            <p className="text-xs text-muted-foreground">Admin Panel</p>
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
                className={cn("w-full justify-start gap-2", isActive && "bg-red-600 text-white hover:bg-red-700")}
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
