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
import { Plus, Edit, Trash2, Users, BookOpen } from "lucide-react"
import type { Class } from "@/lib/types"

// Mock data for demonstration
const mockClasses: Class[] = [
  {
    _id: "1",
    name: "Class 10",
    section: "A",
    subjects: ["math", "physics", "chemistry"],
    teacherId: "teacher1",
    students: ["student1", "student2", "student3"],
    academicYear: "2024-2025",
  },
  {
    _id: "2",
    name: "Class 10",
    section: "B",
    subjects: ["math", "physics", "chemistry"],
    teacherId: "teacher2",
    students: ["student4", "student5"],
    academicYear: "2024-2025",
  },
  {
    _id: "3",
    name: "Class 9",
    section: "A",
    subjects: ["math", "physics", "biology"],
    teacherId: "teacher3",
    students: ["student6", "student7", "student8", "student9"],
    academicYear: "2024-2025",
  },
]

const mockTeachers = [
  { id: "teacher1", name: "আব্দুল করিম" },
  { id: "teacher2", name: "ফাতিমা খাতুন" },
  { id: "teacher3", name: "মোহাম্মদ রহিম" },
]

export function ClassManagement() {
  const [classes, setClasses] = useState<Class[]>(mockClasses)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingClass, setEditingClass] = useState<Class | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    section: "",
    teacherId: "",
    academicYear: "2024-2025",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingClass) {
      // Update existing class
      setClasses(
        classes.map((cls) =>
          cls._id === editingClass._id ? { ...cls, ...formData, subjects: [], students: [] } : cls,
        ),
      )
    } else {
      // Add new class
      const newClass: Class = {
        _id: Date.now().toString(),
        ...formData,
        subjects: [],
        students: [],
      }
      setClasses([...classes, newClass])
    }

    resetForm()
  }

  const resetForm = () => {
    setFormData({
      name: "",
      section: "",
      teacherId: "",
      academicYear: "2024-2025",
    })
    setEditingClass(null)
    setIsDialogOpen(false)
  }

  const handleEdit = (cls: Class) => {
    setEditingClass(cls)
    setFormData({
      name: cls.name,
      section: cls.section,
      teacherId: cls.teacherId,
      academicYear: cls.academicYear,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setClasses(classes.filter((cls) => cls._id !== id))
  }

  const getTeacherName = (teacherId: string) => {
    return mockTeachers.find((t) => t.id === teacherId)?.name || "অনির্ধারিত"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">ক্লাস ব্যবস্থাপনা</h2>
          <p className="text-muted-foreground">স্কুলের সব ক্লাস ও বিভাগ পরিচালনা করুন</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingClass(null)}>
              <Plus className="h-4 w-4 mr-2" />
              নতুন ক্লাস
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingClass ? "ক্লাস সম্পাদনা" : "নতুন ক্লাস যোগ"}</DialogTitle>
              <DialogDescription>ক্লাসের তথ্য পূরণ করুন</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">ক্লাসের নাম</Label>
                <Select value={formData.name} onValueChange={(value) => setFormData({ ...formData, name: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="ক্লাস নির্বাচন করুন" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Class 6">Class 6</SelectItem>
                    <SelectItem value="Class 7">Class 7</SelectItem>
                    <SelectItem value="Class 8">Class 8</SelectItem>
                    <SelectItem value="Class 9">Class 9</SelectItem>
                    <SelectItem value="Class 10">Class 10</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="section">বিভাগ</Label>
                <Select
                  value={formData.section}
                  onValueChange={(value) => setFormData({ ...formData, section: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="বিভাগ নির্বাচন করুন" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A">A</SelectItem>
                    <SelectItem value="B">B</SelectItem>
                    <SelectItem value="C">C</SelectItem>
                    <SelectItem value="D">D</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="teacherId">ক্লাস শিক্ষক</Label>
                <Select
                  value={formData.teacherId}
                  onValueChange={(value) => setFormData({ ...formData, teacherId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="শিক্ষক নির্বাচন করুন" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockTeachers.map((teacher) => (
                      <SelectItem key={teacher.id} value={teacher.id}>
                        {teacher.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="academicYear">শিক্ষাবর্ষ</Label>
                <Input
                  id="academicYear"
                  value={formData.academicYear}
                  onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
                  placeholder="2024-2025"
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" className="flex-1">
                  {editingClass ? "আপডেট করুন" : "যোগ করুন"}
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
            <CardTitle className="text-sm font-medium">মোট ক্লাস</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{classes.length}</div>
            <p className="text-xs text-muted-foreground">সক্রিয় ক্লাস</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">মোট ছাত্র</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{classes.reduce((total, cls) => total + cls.students.length, 0)}</div>
            <p className="text-xs text-muted-foreground">সব ক্লাসে</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">গড় ছাত্র সংখ্যা</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {classes.length > 0
                ? Math.round(classes.reduce((total, cls) => total + cls.students.length, 0) / classes.length)
                : 0}
            </div>
            <p className="text-xs text-muted-foreground">প্রতি ক্লাসে</p>
          </CardContent>
        </Card>
      </div>

      {/* Classes Table */}
      <Card>
        <CardHeader>
          <CardTitle>ক্লাস তালিকা</CardTitle>
          <CardDescription>সব ক্লাসের বিস্তারিত তথ্য</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ক্লাস</TableHead>
                <TableHead>বিভাগ</TableHead>
                <TableHead>ক্লাস শিক্ষক</TableHead>
                <TableHead>ছাত্র সংখ্যা</TableHead>
                <TableHead>বিষয় সংখ্যা</TableHead>
                <TableHead>শিক্ষাবর্ষ</TableHead>
                <TableHead>কার্যক্রম</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {classes.map((cls) => (
                <TableRow key={cls._id}>
                  <TableCell className="font-medium">{cls.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{cls.section}</Badge>
                  </TableCell>
                  <TableCell>{getTeacherName(cls.teacherId)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {cls.students.length}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      {cls.subjects.length}
                    </div>
                  </TableCell>
                  <TableCell>{cls.academicYear}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(cls)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete(cls._id)}>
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
