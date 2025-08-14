"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users, TrendingUp, TrendingDown, Eye } from "lucide-react"
import { formatDate } from "@/lib/utils"

// Mock data for demonstration
const mockAttendanceStats = {
  totalStudents: 1234,
  presentToday: 1156,
  absentToday: 78,
  attendanceRate: 93.7,
  weeklyTrend: 2.3,
}

const mockClassAttendance = [
  {
    classId: "1",
    className: "Class 10 - A",
    totalStudents: 45,
    present: 42,
    absent: 3,
    late: 0,
    attendanceRate: 93.3,
  },
  {
    classId: "2",
    className: "Class 10 - B",
    totalStudents: 43,
    present: 40,
    absent: 2,
    late: 1,
    attendanceRate: 93.0,
  },
  {
    classId: "3",
    className: "Class 9 - A",
    totalStudents: 48,
    present: 46,
    absent: 1,
    late: 1,
    attendanceRate: 95.8,
  },
]

const mockRecentAttendance = [
  {
    studentName: "রাহুল আহমেদ",
    rollNumber: "20240001",
    className: "Class 10 - A",
    status: "absent" as const,
    date: new Date(),
    markedBy: "আব্দুল করিম",
  },
  {
    studentName: "সারা খান",
    rollNumber: "20240002",
    className: "Class 10 - A",
    status: "late" as const,
    date: new Date(),
    markedBy: "আব্দুল করিম",
  },
  {
    studentName: "আলী হাসান",
    rollNumber: "20240015",
    className: "Class 9 - A",
    status: "absent" as const,
    date: new Date(),
    markedBy: "ফাতিমা খাতুন",
  },
]

export function AttendanceOverview() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const [selectedClass, setSelectedClass] = useState("all")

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
          <h2 className="text-2xl font-bold">উপস্থিতি ব্যবস্থাপনা</h2>
          <p className="text-muted-foreground">সব ক্লাসের উপস্থিতি পরিসংখ্যান ও রিপোর্ট</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedDate} onValueChange={setSelectedDate}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={new Date().toISOString().split("T")[0]}>আজ</SelectItem>
              <SelectItem value={new Date(Date.now() - 86400000).toISOString().split("T")[0]}>গতকাল</SelectItem>
              <SelectItem value={new Date(Date.now() - 2 * 86400000).toISOString().split("T")[0]}>পরশু</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">সব ক্লাস</SelectItem>
              <SelectItem value="1">Class 10 - A</SelectItem>
              <SelectItem value="2">Class 10 - B</SelectItem>
              <SelectItem value="3">Class 9 - A</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">মোট ছাত্র</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAttendanceStats.totalStudents}</div>
            <p className="text-xs text-muted-foreground">সব ক্লাসে</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">আজ উপস্থিত</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{mockAttendanceStats.presentToday}</div>
            <p className="text-xs text-muted-foreground">
              {mockAttendanceStats.totalStudents - mockAttendanceStats.presentToday} জন অনুপস্থিত
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">উপস্থিতির হার</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAttendanceStats.attendanceRate}%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+{mockAttendanceStats.weeklyTrend}%</span> গত সপ্তাহের তুলনায়
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">অনুপস্থিত</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{mockAttendanceStats.absentToday}</div>
            <p className="text-xs text-muted-foreground">আজকের মোট</p>
          </CardContent>
        </Card>
      </div>

      {/* Class-wise Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>ক্লাসভিত্তিক উপস্থিতি</CardTitle>
          <CardDescription>আজকের প্রতিটি ক্লাসের উপস্থিতির অবস্থা</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ক্লাস</TableHead>
                <TableHead>মোট ছাত্র</TableHead>
                <TableHead>উপস্থিত</TableHead>
                <TableHead>অনুপস্থিত</TableHead>
                <TableHead>দেরি</TableHead>
                <TableHead>উপস্থিতির হার</TableHead>
                <TableHead>কার্যক্রম</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockClassAttendance.map((classData) => (
                <TableRow key={classData.classId}>
                  <TableCell className="font-medium">{classData.className}</TableCell>
                  <TableCell>{classData.totalStudents}</TableCell>
                  <TableCell>
                    <span className="text-green-600 font-medium">{classData.present}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-red-600 font-medium">{classData.absent}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-orange-600 font-medium">{classData.late}</span>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={classData.attendanceRate >= 90 ? "default" : "secondary"}
                      className={classData.attendanceRate >= 90 ? "bg-green-600" : ""}
                    >
                      {classData.attendanceRate}%
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      বিস্তারিত
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Recent Attendance Activities */}
      <Card>
        <CardHeader>
          <CardTitle>সাম্প্রতিক কার্যক্রম</CardTitle>
          <CardDescription>আজকের অনুপস্থিত ও দেরিতে আসা ছাত্রদের তালিকা</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ছাত্রের নাম</TableHead>
                <TableHead>রোল নম্বর</TableHead>
                <TableHead>ক্লাস</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
                <TableHead>তারিখ</TableHead>
                <TableHead>মার্ক করেছেন</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockRecentAttendance.map((record, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{record.studentName}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{record.rollNumber}</Badge>
                  </TableCell>
                  <TableCell>{record.className}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(record.status)}>{getStatusText(record.status)}</Badge>
                  </TableCell>
                  <TableCell>{formatDate(record.date)}</TableCell>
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
