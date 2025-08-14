"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TrendingUp, CheckCircle, XCircle, Users } from "lucide-react"
import { formatDate } from "@/lib/utils"

// Mock data for demonstration
const mockChildren = [
  {
    id: "1",
    name: "রাহুল আহমেদ",
    rollNumber: "20240001",
    className: "Class 10 - A",
    profileImage: "/placeholder.svg",
    attendance: {
      totalDays: 120,
      presentDays: 110,
      absentDays: 8,
      lateDays: 2,
      attendanceRate: 91.7,
    },
  },
  {
    id: "2",
    name: "ফাতিমা আহমেদ",
    rollNumber: "20240085",
    className: "Class 8 - B",
    profileImage: "/placeholder.svg",
    attendance: {
      totalDays: 118,
      presentDays: 113,
      absentDays: 3,
      lateDays: 2,
      attendanceRate: 95.8,
    },
  },
]

const mockRecentAttendance = [
  {
    childId: "1",
    childName: "রাহুল আহমেদ",
    date: new Date(),
    subject: "গণিত",
    status: "present" as const,
    markedBy: "আব্দুল করিম",
  },
  {
    childId: "2",
    childName: "ফাতিমা আহমেদ",
    date: new Date(),
    subject: "বাংলা",
    status: "present" as const,
    markedBy: "সালমা বেগম",
  },
  {
    childId: "1",
    childName: "রাহুল আহমেদ",
    date: new Date(Date.now() - 86400000),
    subject: "পদার্থবিজ্ঞান",
    status: "late" as const,
    markedBy: "ফাতিমা খাতুন",
  },
  {
    childId: "2",
    childName: "ফাতিমা আহমেদ",
    date: new Date(Date.now() - 86400000),
    subject: "গণিত",
    status: "absent" as const,
    markedBy: "রফিক উদ্দিন",
  },
]

export function ParentAttendanceView() {
  const [selectedChild, setSelectedChild] = useState("all")
  const [selectedMonth, setSelectedMonth] = useState("all")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
      case "absent":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
      case "late":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "present":
        return "উপস্থিত"
      case "absent":
        return "অনুপস্থিত"
      case "late":
        return "দেরি"
      default:
        return "অজানা"
    }
  }

  const filteredAttendance =
    selectedChild === "all"
      ? mockRecentAttendance
      : mockRecentAttendance.filter((record) => record.childId === selectedChild)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">সন্তানের উপস্থিতি</h2>
          <p className="text-muted-foreground">আপনার সন্তানদের উপস্থিতির রেকর্ড ও পরিসংখ্যান</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedChild} onValueChange={setSelectedChild}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">সব সন্তান</SelectItem>
              {mockChildren.map((child) => (
                <SelectItem key={child.id} value={child.id}>
                  {child.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedMonth} onValueChange={setSelectedMonth}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">সব মাস</SelectItem>
              <SelectItem value="january">জানুয়ারি</SelectItem>
              <SelectItem value="february">ফেব্রুয়ারি</SelectItem>
              <SelectItem value="march">মার্চ</SelectItem>
              <SelectItem value="april">এপ্রিল</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Children Overview */}
      <div className="grid gap-4 md:grid-cols-2">
        {mockChildren.map((child) => (
          <Card key={child.id}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={child.profileImage || "/placeholder.svg"} />
                  <AvatarFallback>
                    {child.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-lg">{child.name}</CardTitle>
                  <CardDescription>
                    {child.className} | রোল: {child.rollNumber}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{child.attendance.attendanceRate}%</div>
                  <p className="text-sm text-muted-foreground">উপস্থিতির হার</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{child.attendance.presentDays}</div>
                  <p className="text-sm text-muted-foreground">উপস্থিত দিন</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-4">
                <div className="text-center p-2 bg-green-50 dark:bg-green-900/20 rounded">
                  <div className="text-sm font-medium text-green-600">{child.attendance.presentDays}</div>
                  <div className="text-xs text-muted-foreground">উপস্থিত</div>
                </div>
                <div className="text-center p-2 bg-red-50 dark:bg-red-900/20 rounded">
                  <div className="text-sm font-medium text-red-600">{child.attendance.absentDays}</div>
                  <div className="text-xs text-muted-foreground">অনুপস্থিত</div>
                </div>
                <div className="text-center p-2 bg-orange-50 dark:bg-orange-900/20 rounded">
                  <div className="text-sm font-medium text-orange-600">{child.attendance.lateDays}</div>
                  <div className="text-xs text-muted-foreground">দেরি</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Overall Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">সন্তান সংখ্যা</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockChildren.length}</div>
            <p className="text-xs text-muted-foreground">এই স্কুলে</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">গড় উপস্থিতি</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(
                mockChildren.reduce((sum, child) => sum + child.attendance.attendanceRate, 0) / mockChildren.length
              ).toFixed(1)}
              %
            </div>
            <p className="text-xs text-muted-foreground">সব সন্তানের</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">আজ উপস্থিত</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {
                mockRecentAttendance.filter(
                  (r) => r.date.toDateString() === new Date().toDateString() && r.status === "present",
                ).length
              }
            </div>
            <p className="text-xs text-muted-foreground">সন্তান</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">আজ অনুপস্থিত</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {
                mockRecentAttendance.filter(
                  (r) => r.date.toDateString() === new Date().toDateString() && r.status === "absent",
                ).length
              }
            </div>
            <p className="text-xs text-muted-foreground">সন্তান</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>সাম্প্রতিক উপস্থিতি</CardTitle>
          <CardDescription>
            {selectedChild === "all" ? "সব সন্তানের" : mockChildren.find((c) => c.id === selectedChild)?.name + " এর"}{" "}
            সাম্প্রতিক উপস্থিতির রেকর্ড
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>সন্তান</TableHead>
                <TableHead>তারিখ</TableHead>
                <TableHead>বিষয়</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
                <TableHead>মার্ক করেছেন</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAttendance.map((record, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{record.childName}</TableCell>
                  <TableCell>{formatDate(record.date)}</TableCell>
                  <TableCell>{record.subject}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(record.status)}>{getStatusText(record.status)}</Badge>
                  </TableCell>
                  <TableCell>{record.markedBy}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
