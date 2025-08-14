"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Calendar, TrendingUp, CheckCircle, XCircle, Clock } from "lucide-react"
import { formatDate } from "@/lib/utils"

// Mock data for demonstration
const mockAttendanceData = {
  totalDays: 120,
  presentDays: 110,
  absentDays: 8,
  lateDays: 2,
  attendanceRate: 91.7,
}

const mockMonthlyAttendance = [
  { month: "জানুয়ারি", totalDays: 22, present: 20, absent: 2, late: 0, rate: 90.9 },
  { month: "ফেব্রুয়ারি", totalDays: 20, present: 19, absent: 1, late: 0, rate: 95.0 },
  { month: "মার্চ", totalDays: 23, present: 22, absent: 0, late: 1, rate: 95.7 },
  { month: "এপ্রিল", totalDays: 21, present: 20, absent: 1, late: 0, rate: 95.2 },
]

const mockRecentAttendance = [
  { date: new Date(), subject: "গণিত", status: "present" as const, markedBy: "আব্দুল করিম" },
  { date: new Date(Date.now() - 86400000), subject: "পদার্থবিজ্ঞান", status: "present" as const, markedBy: "ফাতিমা খাতুন" },
  { date: new Date(Date.now() - 2 * 86400000), subject: "রসায়ন", status: "late" as const, markedBy: "মোহাম্মদ রহিম" },
  { date: new Date(Date.now() - 3 * 86400000), subject: "ইংরেজি", status: "absent" as const, markedBy: "সালমা বেগম" },
  { date: new Date(Date.now() - 4 * 86400000), subject: "বাংলা", status: "present" as const, markedBy: "রফিক উদ্দিন" },
]

export function StudentAttendanceView() {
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">আমার উপস্থিতি</h2>
          <p className="text-muted-foreground">আপনার উপস্থিতির রেকর্ড ও পরিসংখ্যান</p>
        </div>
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

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">মোট দিন</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAttendanceData.totalDays}</div>
            <p className="text-xs text-muted-foreground">এই বছর</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">উপস্থিত</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{mockAttendanceData.presentDays}</div>
            <p className="text-xs text-muted-foreground">দিন</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">অনুপস্থিত</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{mockAttendanceData.absentDays}</div>
            <p className="text-xs text-muted-foreground">দিন</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">দেরি</CardTitle>
            <Clock className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{mockAttendanceData.lateDays}</div>
            <p className="text-xs text-muted-foreground">দিন</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">উপস্থিতির হার</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAttendanceData.attendanceRate}%</div>
            <p className="text-xs text-muted-foreground">সামগ্রিক</p>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>মাসিক উপস্থিতি</CardTitle>
          <CardDescription>প্রতি মাসের উপস্থিতির পরিসংখ্যান</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>মাস</TableHead>
                <TableHead>মোট দিন</TableHead>
                <TableHead>উপস্থিত</TableHead>
                <TableHead>অনুপস্থিত</TableHead>
                <TableHead>দেরি</TableHead>
                <TableHead>উপস্থিতির হার</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockMonthlyAttendance.map((month, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{month.month}</TableCell>
                  <TableCell>{month.totalDays}</TableCell>
                  <TableCell>
                    <span className="text-green-600 font-medium">{month.present}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-red-600 font-medium">{month.absent}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-orange-600 font-medium">{month.late}</span>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={month.rate >= 90 ? "default" : "secondary"}
                      className={month.rate >= 90 ? "bg-green-600" : ""}
                    >
                      {month.rate}%
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Recent Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>সাম্প্রতিক উপস্থিতি</CardTitle>
          <CardDescription>গত কয়েক দিনের উপস্থিতির রেকর্ড</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>তারিখ</TableHead>
                <TableHead>বিষয়</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
                <TableHead>মার্ক করেছেন</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockRecentAttendance.map((record, index) => (
                <TableRow key={index}>
                  <TableCell>{formatDate(record.date)}</TableCell>
                  <TableCell className="font-medium">{record.subject}</TableCell>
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
