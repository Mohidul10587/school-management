"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CheckCircle, XCircle, Clock, Save, Users, Calendar } from "lucide-react"
import { formatDate } from "@/lib/utils"

// Mock data for demonstration
const mockClasses = [
  { id: "1", name: "Class 10 - A", subject: "গণিত" },
  { id: "2", name: "Class 9 - B", subject: "পদার্থবিজ্ঞান" },
]

const mockStudents = [
  {
    id: "1",
    name: "রাহুল আহমেদ",
    rollNumber: "20240001",
    profileImage: "/placeholder.svg",
  },
  {
    id: "2",
    name: "সারা খান",
    rollNumber: "20240002",
    profileImage: "/placeholder.svg",
  },
  {
    id: "3",
    name: "আলী হাসান",
    rollNumber: "20240003",
    profileImage: "/placeholder.svg",
  },
  {
    id: "4",
    name: "ফাতিমা বেগম",
    rollNumber: "20240004",
    profileImage: "/placeholder.svg",
  },
  {
    id: "5",
    name: "করিম উদ্দিন",
    rollNumber: "20240005",
    profileImage: "/placeholder.svg",
  },
]

type AttendanceStatus = "present" | "absent" | "late"

export function AttendanceMarking() {
  const [selectedClass, setSelectedClass] = useState("")
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>({})
  const [isSaving, setIsSaving] = useState(false)

  const handleAttendanceChange = (studentId: string, status: AttendanceStatus) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: status,
    }))
  }

  const handleSaveAttendance = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
    // Show success message
    alert("উপস্থিতি সফলভাবে সংরক্ষিত হয়েছে!")
  }

  const getAttendanceStats = () => {
    const total = mockStudents.length
    const present = Object.values(attendance).filter((status) => status === "present").length
    const absent = Object.values(attendance).filter((status) => status === "absent").length
    const late = Object.values(attendance).filter((status) => status === "late").length
    const unmarked = total - present - absent - late

    return { total, present, absent, late, unmarked }
  }

  const stats = getAttendanceStats()

  const getStatusButton = (studentId: string, status: AttendanceStatus, icon: React.ReactNode, label: string) => {
    const isSelected = attendance[studentId] === status
    const baseClasses = "flex items-center gap-1 px-3 py-1 rounded-md text-sm font-medium transition-colors"

    let statusClasses = ""
    switch (status) {
      case "present":
        statusClasses = isSelected
          ? "bg-green-600 text-white"
          : "bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/20 dark:text-green-400 dark:hover:bg-green-900/40"
        break
      case "absent":
        statusClasses = isSelected
          ? "bg-red-600 text-white"
          : "bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40"
        break
      case "late":
        statusClasses = isSelected
          ? "bg-orange-600 text-white"
          : "bg-orange-100 text-orange-700 hover:bg-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:hover:bg-orange-900/40"
        break
    }

    return (
      <Button
        variant="ghost"
        size="sm"
        className={`${baseClasses} ${statusClasses}`}
        onClick={() => handleAttendanceChange(studentId, status)}
      >
        {icon}
        {label}
      </Button>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">উপস্থিতি নেওয়া</h2>
          <p className="text-muted-foreground">আপনার ক্লাসের ছাত্রদের উপস্থিতি মার্ক করুন</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedDate} onValueChange={setSelectedDate}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={new Date().toISOString().split("T")[0]}>আজ</SelectItem>
              <SelectItem value={new Date(Date.now() - 86400000).toISOString().split("T")[0]}>গতকাল</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="ক্লাস নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              {mockClasses.map((cls) => (
                <SelectItem key={cls.id} value={cls.id}>
                  {cls.name} - {cls.subject}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {selectedClass && (
        <>
          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">মোট ছাত্র</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.total}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">উপস্থিত</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{stats.present}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">অনুপস্থিত</CardTitle>
                <XCircle className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{stats.absent}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">দেরি</CardTitle>
                <Clock className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{stats.late}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">অমার্ক</CardTitle>
                <Calendar className="h-4 w-4 text-gray-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-600">{stats.unmarked}</div>
              </CardContent>
            </Card>
          </div>

          {/* Attendance Marking */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>
                    {mockClasses.find((c) => c.id === selectedClass)?.name} -{" "}
                    {mockClasses.find((c) => c.id === selectedClass)?.subject}
                  </CardTitle>
                  <CardDescription>তারিখ: {formatDate(new Date(selectedDate))}</CardDescription>
                </div>
                <Button onClick={handleSaveAttendance} disabled={isSaving || stats.unmarked > 0}>
                  <Save className="h-4 w-4 mr-2" />
                  {isSaving ? "সংরক্ষণ করা হচ্ছে..." : "উপস্থিতি সংরক্ষণ"}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ছাত্র</TableHead>
                    <TableHead>রোল নম্বর</TableHead>
                    <TableHead>উপস্থিতি</TableHead>
                    <TableHead>স্ট্যাটাস</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockStudents.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={student.profileImage || "/placeholder.svg"} />
                            <AvatarFallback>
                              {student.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{student.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{student.rollNumber}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          {getStatusButton(student.id, "present", <CheckCircle className="h-4 w-4" />, "উপস্থিত")}
                          {getStatusButton(student.id, "absent", <XCircle className="h-4 w-4" />, "অনুপস্থিত")}
                          {getStatusButton(student.id, "late", <Clock className="h-4 w-4" />, "দেরি")}
                        </div>
                      </TableCell>
                      <TableCell>
                        {attendance[student.id] ? (
                          <Badge
                            className={
                              attendance[student.id] === "present"
                                ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                                : attendance[student.id] === "absent"
                                  ? "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
                                  : "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400"
                            }
                          >
                            {attendance[student.id] === "present"
                              ? "উপস্থিত"
                              : attendance[student.id] === "absent"
                                ? "অনুপস্থিত"
                                : "দেরি"}
                          </Badge>
                        ) : (
                          <Badge variant="secondary">অমার্ক</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      )}

      {!selectedClass && (
        <Card>
          <CardContent className="flex items-center justify-center py-12">
            <div className="text-center">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">ক্লাস নির্বাচন করুন</h3>
              <p className="text-muted-foreground">উপস্থিতি নেওয়ার জন্য উপরে থেকে একটি ক্লাস নির্বাচন করুন</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
