"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Plus, Edit, Trash2, GraduationCap, Users, UserCheck } from "lucide-react"

// Mock data for demonstration
const mockStudents = [
  {
    user: {
      _id: "1",
      name: "রাহুল আহমেদ",
      email: "rahul@student.com",
      role: "student" as const,
      contactInfo: { phone: "01712345678", address: "ঢাকা" },
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      passwordHash: "",
    },
    profile: {
      _id: "1",
      userId: "1",
      rollNumber: "20240001",
      classId: "1",
      section: "A",
      admissionDate: new Date("2024-01-15"),
      dateOfBirth: new Date("2008-05-10"),
      guardianInfo: {
        fatherName: "আব্দুল আহমেদ",
        motherName: "ফাতিমা আহমেদ",
        guardianPhone: "01712345679",
        emergencyContact: "01712345680",
      },
    },
  },
  {
    user: {
      _id: "2",
      name: "সারা খান",
      email: "sara@student.com",
      role: "student" as const,
      contactInfo: { phone: "01812345678", address: "চট্টগ্রাম" },
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      passwordHash: "",
    },
    profile: {
      _id: "2",
      userId: "2",
      rollNumber: "20240002",
      classId: "1",
      section: "A",
      admissionDate: new Date("2024-01-16"),
      dateOfBirth: new Date("2008-08-22"),
      guardianInfo: {
        fatherName: "মোহাম্মদ খান",
        motherName: "রোকেয়া খান",
        guardianPhone: "01812345679",
        emergencyContact: "01812345680",
      },
    },
  },
]

const mockClasses = [
  { id: "1", name: "Class 10 - A" },
  { id: "2", name: "Class 10 - B" },
  { id: "3", name: "Class 9 - A" },
]

export function StudentManagement() {
  const [students, setStudents] = useState(mockStudents)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingStudent, setEditingStudent] = useState<(typeof mockStudents)[0] | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    rollNumber: "",
    classId: "",
    section: "",
    dateOfBirth: "",
    fatherName: "",
    motherName: "",
    guardianPhone: "",
    emergencyContact: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingStudent) {
      // Update existing student
      setStudents(
        students.map((student) =>
          student.user._id === editingStudent.user._id
            ? {
                user: {
                  ...student.user,
                  name: formData.name,
                  email: formData.email,
                  contactInfo: {
                    phone: formData.phone,
                    address: formData.address,
                  },
                },
                profile: {
                  ...student.profile,
                  rollNumber: formData.rollNumber,
                  classId: formData.classId,
                  section: formData.section,
                  dateOfBirth: new Date(formData.dateOfBirth),
                  guardianInfo: {
                    fatherName: formData.fatherName,
                    motherName: formData.motherName,
                    guardianPhone: formData.guardianPhone,
                    emergencyContact: formData.emergencyContact,
                  },
                },
              }
            : student,
        ),
      )
    } else {
      // Add new student
      const newId = Date.now().toString()
      const newStudent = {
        user: {
          _id: newId,
          name: formData.name,
          email: formData.email,
          role: "student" as const,
          contactInfo: {
            phone: formData.phone,
            address: formData.address,
          },
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
          passwordHash: "",
        },
        profile: {
          _id: newId,
          userId: newId,
          rollNumber: formData.rollNumber,
          classId: formData.classId,
          section: formData.section,
          admissionDate: new Date(),
          dateOfBirth: new Date(formData.dateOfBirth),
          guardianInfo: {
            fatherName: formData.fatherName,
            motherName: formData.motherName,
            guardianPhone: formData.guardianPhone,
            emergencyContact: formData.emergencyContact,
          },
        },
      }
      setStudents([...students, newStudent])
    }

    resetForm()
  }

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      rollNumber: "",
      classId: "",
      section: "",
      dateOfBirth: "",
      fatherName: "",
      motherName: "",
      guardianPhone: "",
      emergencyContact: "",
    })
    setEditingStudent(null)
    setIsDialogOpen(false)
  }

  const handleEdit = (student: (typeof mockStudents)[0]) => {
    setEditingStudent(student)
    setFormData({
      name: student.user.name,
      email: student.user.email,
      phone: student.user.contactInfo.phone,
      address: student.user.contactInfo.address,
      rollNumber: student.profile.rollNumber,
      classId: student.profile.classId,
      section: student.profile.section,
      dateOfBirth: student.profile.dateOfBirth.toISOString().split("T")[0],
      fatherName: student.profile.guardianInfo.fatherName,
      motherName: student.profile.guardianInfo.motherName,
      guardianPhone: student.profile.guardianInfo.guardianPhone,
      emergencyContact: student.profile.guardianInfo.emergencyContact,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setStudents(students.filter((student) => student.user._id !== id))
  }

  const getClassName = (classId: string) => {
    return mockClasses.find((c) => c.id === classId)?.name || "অনির্ধারিত"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">ছাত্র ব্যবস্থাপনা</h2>
          <p className="text-muted-foreground">স্কুলের সব ছাত্রের তথ্য পরিচালনা করুন</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingStudent(null)}>
              <Plus className="h-4 w-4 mr-2" />
              নতুন ছাত্র
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingStudent ? "ছাত্র তথ্য সম্পাদনা" : "নতুন ছাত্র ভর্তি"}</DialogTitle>
              <DialogDescription>ছাত্রের সব তথ্য সঠিকভাবে পূরণ করুন</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">ছাত্রের নাম *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="পূর্ণ নাম"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">ইমেইল *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="student@example.com"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="rollNumber">রোল নম্বর *</Label>
                  <Input
                    id="rollNumber"
                    value={formData.rollNumber}
                    onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                    placeholder="20240001"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">জন্ম তারিখ *</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="classId">ক্লাস *</Label>
                  <Select
                    value={formData.classId}
                    onValueChange={(value) => setFormData({ ...formData, classId: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="ক্লাস নির্বাচন" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockClasses.map((cls) => (
                        <SelectItem key={cls.id} value={cls.id}>
                          {cls.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="section">বিভাগ *</Label>
                  <Select
                    value={formData.section}
                    onValueChange={(value) => setFormData({ ...formData, section: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="বিভাগ" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A">A</SelectItem>
                      <SelectItem value="B">B</SelectItem>
                      <SelectItem value="C">C</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">মোবাইল</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="01712345678"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">ঠিকানা</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="সম্পূর্ণ ঠিকানা"
                />
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium mb-3">অভিভাবকের তথ্য</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fatherName">পিতার নাম *</Label>
                    <Input
                      id="fatherName"
                      value={formData.fatherName}
                      onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                      placeholder="পিতার পূর্ণ নাম"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="motherName">মাতার নাম *</Label>
                    <Input
                      id="motherName"
                      value={formData.motherName}
                      onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
                      placeholder="মাতার পূর্ণ নাম"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="guardianPhone">অভিভাবকের মোবাইল *</Label>
                    <Input
                      id="guardianPhone"
                      value={formData.guardianPhone}
                      onChange={(e) => setFormData({ ...formData, guardianPhone: e.target.value })}
                      placeholder="01712345679"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergencyContact">জরুরি যোগাযোগ</Label>
                    <Input
                      id="emergencyContact"
                      value={formData.emergencyContact}
                      onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                      placeholder="01712345680"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex-1">
                  {editingStudent ? "আপডেট করুন" : "ভর্তি করুন"}
                </Button>
                <Button type="button" variant="outline" onClick={resetForm}>
                  বাতিল
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">মোট ছাত্র</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{students.length}</div>
            <p className="text-xs text-muted-foreground">সক্রিয় ছাত্র</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">নতুন ভর্তি</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {students.filter((s) => new Date(s.profile.admissionDate).getMonth() === new Date().getMonth()).length}
            </div>
            <p className="text-xs text-muted-foreground">এই মাসে</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">গড় বয়স</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {students.length > 0
                ? Math.round(
                    students.reduce((sum, s) => {
                      const age = new Date().getFullYear() - s.profile.dateOfBirth.getFullYear()
                      return sum + age
                    }, 0) / students.length,
                  )
                : 0}{" "}
              বছর
            </div>
            <p className="text-xs text-muted-foreground">সব ছাত্রের</p>
          </CardContent>
        </Card>
      </div>

      {/* Students Table */}
      <Card>
        <CardHeader>
          <CardTitle>ছাত্র তালিকা</CardTitle>
          <CardDescription>সব ছাত্রের বিস্তারিত তথ্য</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ছাত্র</TableHead>
                <TableHead>রোল নম্বর</TableHead>
                <TableHead>ক্লাস</TableHead>
                <TableHead>অভিভাবক</TableHead>
                <TableHead>যোগাযোগ</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
                <TableHead>কার্যক্রম</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student.user._id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback>
                          {student.user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{student.user.name}</p>
                        <p className="text-sm text-muted-foreground">{student.user.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{student.profile.rollNumber}</Badge>
                  </TableCell>
                  <TableCell>{getClassName(student.profile.classId)}</TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm font-medium">{student.profile.guardianInfo.fatherName}</p>
                      <p className="text-xs text-muted-foreground">{student.profile.guardianInfo.guardianPhone}</p>
                    </div>
                  </TableCell>
                  <TableCell>{student.user.contactInfo.phone}</TableCell>
                  <TableCell>
                    <Badge variant={student.user.isActive ? "default" : "secondary"}>
                      {student.user.isActive ? "সক্রিয়" : "নিষ্ক্রিয়"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(student)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete(student.user._id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
