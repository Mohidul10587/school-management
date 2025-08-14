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
import { Textarea } from "@/components/ui/textarea"
import { Plus, Edit, Trash2, BookOpen, User } from "lucide-react"
import type { Subject } from "@/lib/types"

// Mock data for demonstration
const mockSubjects: Subject[] = [
  {
    _id: "1",
    name: "গণিত",
    code: "MATH101",
    classId: "1",
    teacherId: "teacher1",
    description: "উচ্চ মাধ্যমিক গণিত",
  },
  {
    _id: "2",
    name: "পদার্থবিজ্ঞান",
    code: "PHY101",
    classId: "1",
    teacherId: "teacher2",
    description: "পদার্থবিজ্ঞানের মূল বিষয়সমূহ",
  },
  {
    _id: "3",
    name: "রসায়ন",
    code: "CHEM101",
    classId: "1",
    teacherId: "teacher3",
    description: "রসায়নের প্রাথমিক ধারণা",
  },
]

const mockClasses = [
  { id: "1", name: "Class 10 - A" },
  { id: "2", name: "Class 10 - B" },
  { id: "3", name: "Class 9 - A" },
]

const mockTeachers = [
  { id: "teacher1", name: "আব্দুল করিম" },
  { id: "teacher2", name: "ফাতিমা খাতুন" },
  { id: "teacher3", name: "মোহাম্মদ রহিম" },
]

export function SubjectManagement() {
  const [subjects, setSubjects] = useState<Subject[]>(mockSubjects)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    classId: "",
    teacherId: "",
    description: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingSubject) {
      // Update existing subject
      setSubjects(
        subjects.map((subject) => (subject._id === editingSubject._id ? { ...subject, ...formData } : subject)),
      )
    } else {
      // Add new subject
      const newSubject: Subject = {
        _id: Date.now().toString(),
        ...formData,
      }
      setSubjects([...subjects, newSubject])
    }

    resetForm()
  }

  const resetForm = () => {
    setFormData({
      name: "",
      code: "",
      classId: "",
      teacherId: "",
      description: "",
    })
    setEditingSubject(null)
    setIsDialogOpen(false)
  }

  const handleEdit = (subject: Subject) => {
    setEditingSubject(subject)
    setFormData({
      name: subject.name,
      code: subject.code,
      classId: subject.classId,
      teacherId: subject.teacherId,
      description: subject.description || "",
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setSubjects(subjects.filter((subject) => subject._id !== id))
  }

  const getClassName = (classId: string) => {
    return mockClasses.find((c) => c.id === classId)?.name || "অনির্ধারিত"
  }

  const getTeacherName = (teacherId: string) => {
    return mockTeachers.find((t) => t.id === teacherId)?.name || "অনির্ধারিত"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">বিষয় ব্যবস্থাপনা</h2>
          <p className="text-muted-foreground">স্কুলের সব বিষয় ও পাঠ্যক্রম পরিচালনা করুন</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingSubject(null)}>
              <Plus className="h-4 w-4 mr-2" />
              নতুন বিষয়
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{editingSubject ? "বিষয় সম্পাদনা" : "নতুন বিষয় যোগ"}</DialogTitle>
              <DialogDescription>বিষয়ের তথ্য পূরণ করুন</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">বিষয়ের নাম</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="যেমন: গণিত, পদার্থবিজ্ঞান"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="code">বিষয় কোড</Label>
                <Input
                  id="code"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  placeholder="যেমন: MATH101, PHY101"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="classId">ক্লাস</Label>
                <Select
                  value={formData.classId}
                  onValueChange={(value) => setFormData({ ...formData, classId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="ক্লাস নির্বাচন করুন" />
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
                <Label htmlFor="teacherId">বিষয় শিক্ষক</Label>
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
                <Label htmlFor="description">বিবরণ</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="বিষয়ের সংক্ষিপ্ত বিবরণ"
                  rows={3}
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" className="flex-1">
                  {editingSubject ? "আপডেট করুন" : "যোগ করুন"}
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
            <CardTitle className="text-sm font-medium">মোট বিষয়</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{subjects.length}</div>
            <p className="text-xs text-muted-foreground">সক্রিয় বিষয়</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">বিষয় শিক্ষক</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{new Set(subjects.map((s) => s.teacherId)).size}</div>
            <p className="text-xs text-muted-foreground">অনন্য শিক্ষক</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">গড় বিষয়</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockClasses.length > 0 ? Math.round(subjects.length / mockClasses.length) : 0}
            </div>
            <p className="text-xs text-muted-foreground">প্রতি ক্লাসে</p>
          </CardContent>
        </Card>
      </div>

      {/* Subjects Table */}
      <Card>
        <CardHeader>
          <CardTitle>বিষয় তালিকা</CardTitle>
          <CardDescription>সব বিষয়ের বিস্তারিত তথ্য</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>বিষয়ের নাম</TableHead>
                <TableHead>কোড</TableHead>
                <TableHead>ক্লাস</TableHead>
                <TableHead>শিক্ষক</TableHead>
                <TableHead>বিবরণ</TableHead>
                <TableHead>কার্যক্রম</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subjects.map((subject) => (
                <TableRow key={subject._id}>
                  <TableCell className="font-medium">{subject.name}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{subject.code}</Badge>
                  </TableCell>
                  <TableCell>{getClassName(subject.classId)}</TableCell>
                  <TableCell>{getTeacherName(subject.teacherId)}</TableCell>
                  <TableCell className="max-w-xs truncate">{subject.description || "কোন বিবরণ নেই"}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(subject)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete(subject._id)}>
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
