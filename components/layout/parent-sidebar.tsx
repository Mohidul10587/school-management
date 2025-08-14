"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar, BarChart3, DollarSign, MessageSquare, Bell, Users, Home, FileText } from "lucide-react"

const navigation = [
  { name: "ড্যাশবোর্ড", href: "/parent/dashboard", icon: Home },
  { name: "সন্তানের তথ্য", href: "/parent/children", icon: Users },
  { name: "উপস্থিতি", href: "/parent/attendance", icon: Calendar },
  { name: "ফলাফল", href: "/parent/results", icon: BarChart3 },
  { name: "ফি পেমেন্ট", href: "/parent/fees", icon: DollarSign },
  { name: "রিপোর্ট কার্ড", href: "/parent/reports", icon: FileText },
  { name: "নোটিশ", href: "/parent/notices", icon: Bell },
  { name: "বার্তা", href: "/parent/messages", icon: MessageSquare },
]

export function ParentSidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col bg-purple-50 dark:bg-purple-950/20">
      {/* Logo/Brand */}
      <div className="flex h-16 items-center border-b px-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-purple-600 flex items-center justify-center">
            <Calendar className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold">অভিভাবক প্যানেল</p>
            <p className="text-xs text-muted-foreground">Parent Panel</p>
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
                className={cn("w-full justify-start gap-2", isActive && "bg-purple-600 text-white hover:bg-purple-700")}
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
