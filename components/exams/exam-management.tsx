"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, FileText, Plus, Edit, Trash2, Eye } from "lucide-react"

// Mock exam data with comprehensive details
const mockExams = [
  {
    id: 1,
    name: "First Term Examination",
    namebn: "প্রথম সাময়িক পরীক্ষা",
    type: "Term Exam",
    class: "Class 10",
    subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "English"],
    startDate: "2024-03-15",
    endDate: "2024-03-25",
    status: "Scheduled",
    totalStudents: 45,
    resultsPublished: false,
  },
  {
    id: 2,
    name: "Mid-term Assessment",
    namebn: "মধ্যবর্তী মূল্যায়ন",
    type: "Assessment",
    class: "Class 9",
    subjects: ["Mathematics", "Science", "Social Studies", "English", "Bengali"],
    startDate: "2024-02-20",
    endDate: "2024-02-28",
    status: "Completed",
    totalStudents: 52,
    resultsPublished: true,
  },
  {
    id: 3,
    name: "Annual Examination",
    namebn: "বার্ষিক পরীক্ষা",
    type: "Annual Exam",
    class: "Class 8",
    subjects: ["Mathematics", "Science", "English", "Bengali", "Social Studies"],
    startDate: "2024-04-10",
    endDate: "2024-04-20",
    status: "Draft",
    totalStudents: 38,
    resultsPublished: false,
  },
]

export function ExamManagement() {
  const [exams, setExams] = useState(mockExams)
  const [showForm, setShowForm] = useState(false)
  const [editingExam, setEditingExam] = useState<any>(null)
  const [language, setLanguage] = useState<"en" | "bn">("en")

  const [formData, setFormData] = useState({
    name: "",
    namebn: "",
    type: "",
    class: "",
    subjects: [] as string[],
    startDate: "",
    endDate: "",
    instructions: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingExam) {
      setExams(exams.map((exam) => (exam.id === editingExam.id ? { ...exam, ...formData, id: editingExam.id } : exam)))
    } else {
      const newExam = {
        ...formData,
        id: Date.now(),
        status: "Draft",
        totalStudents: Math.floor(Math.random() * 50) + 20,
        resultsPublished: false,
      }
      setExams([...exams, newExam])
    }
    setShowForm(false)
    setEditingExam(null)
    setFormData({
      name: "",
      namebn: "",
      type: "",
      class: "",
      subjects: [],
      startDate: "",
      endDate: "",
      instructions: "",
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Scheduled":
        return "bg-blue-100 text-blue-800"
      case "Completed":
        return "bg-green-100 text-green-800"
      case "Draft":
        return "bg-gray-100 text-gray-800"
      case "Ongoing":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const text = {
    en: {
      title: "Exam Management",
      subtitle: "Create and manage school examinations",
      addExam: "Add New Exam",
      totalExams: "Total Exams",
      scheduled: "Scheduled",
      completed: "Completed",
      examName: "Exam Name",
      examNameBn: "Exam Name (Bengali)",
      examType: "Exam Type",
      class: "Class",
      subjects: "Subjects",
      startDate: "Start Date",
      endDate: "End Date",
      instructions: "Instructions",
      status: "Status",
      students: "Students",
      actions: "Actions",
      save: "Save Exam",
      cancel: "Cancel",
      edit: "Edit",
      delete: "Delete",
      view: "View Results",
    },
    bn: {
      title: "পরীক্ষা ব্যবস্থাপনা",
      subtitle: "স্কুল পরীক্ষা তৈরি এবং পরিচালনা করুন",
      addExam: "নতুন পরীক্ষা যোগ করুন",
      totalExams: "মোট পরীক্ষা",
      scheduled: "নির্ধারিত",
      completed: "সম্পন্ন",
      examName: "পরীক্ষার নাম",
      examNameBn: "পরীক্ষার নাম (বাংলা)",
      examType: "পরীক্ষার ধরন",
      class: "শ্রেণী",
      subjects: "বিষয়সমূহ",
      startDate: "শুরুর তারিখ",
      endDate: "শেষের তারিখ",
      instructions: "নির্দেশনা",
      status: "অবস্থা",
      students: "শিক্ষার্থী",
      actions: "কার্যক্রম",
      save: "পরীক্ষা সংরক্ষণ",
      cancel: "বাতিল",
      edit: "সম্পাদনা",
      delete: "মুছুন",
      view: "ফলাফল দেখুন",
    },
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{text[language].title}</h1>
          <p className="text-gray-600">{text[language].subtitle}</p>
        </div>
        <div className="flex items-center gap-4">
          <Select value={language} onValueChange={(value: "en" | "bn") => setLanguage(value)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="bn">বাংলা</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={() => setShowForm(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            {text[language].addExam}
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].totalExams}</p>
                <p className="text-2xl font-bold text-gray-900">{exams.length}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].scheduled}</p>
                <p className="text-2xl font-bold text-blue-600">
                  {exams.filter((e) => e.status === "Scheduled").length}
                </p>
              </div>
              <Calendar className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].completed}</p>
                <p className="text-2xl font-bold text-green-600">
                  {exams.filter((e) => e.status === "Completed").length}
                </p>
              </div>
              <Clock className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total {text[language].students}</p>
                <p className="text-2xl font-bold text-purple-600">
                  {exams.reduce((sum, exam) => sum + exam.totalStudents, 0)}
                </p>
              </div>
              <Users className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingExam ? "Edit Exam" : text[language].addExam}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">{text[language].examName}</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="namebn">{text[language].examNameBn}</Label>
                  <Input
                    id="namebn"
                    value={formData.namebn}
                    onChange={(e) => setFormData({ ...formData, namebn: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="type">{text[language].examType}</Label>
                  <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select exam type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Term Exam">Term Exam</SelectItem>
                      <SelectItem value="Assessment">Assessment</SelectItem>
                      <SelectItem value="Annual Exam">Annual Exam</SelectItem>
                      <SelectItem value="Monthly Test">Monthly Test</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="class">{text[language].class}</Label>
                  <Select value={formData.class} onValueChange={(value) => setFormData({ ...formData, class: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select class" />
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
                <div>
                  <Label htmlFor="startDate">{text[language].startDate}</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="endDate">{text[language].endDate}</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="instructions">{text[language].instructions}</Label>
                <Textarea
                  id="instructions"
                  value={formData.instructions}
                  onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                  placeholder="Enter exam instructions and guidelines..."
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  {text[language].cancel}
                </Button>
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                  {text[language].save}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Exams List */}
      <Card>
        <CardHeader>
          <CardTitle>All Exams</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {exams.map((exam) => (
              <div key={exam.id} className="border rounded-lg p-4 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">
                        {language === "bn" && exam.namebn ? exam.namebn : exam.name}
                      </h3>
                      <Badge className={getStatusColor(exam.status)}>{exam.status}</Badge>
                      {exam.resultsPublished && (
                        <Badge className="bg-green-100 text-green-800">Results Published</Badge>
                      )}
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">{text[language].class}:</span> {exam.class}
                      </div>
                      <div>
                        <span className="font-medium">Type:</span> {exam.type}
                      </div>
                      <div>
                        <span className="font-medium">Duration:</span> {exam.startDate} to {exam.endDate}
                      </div>
                      <div>
                        <span className="font-medium">{text[language].students}:</span> {exam.totalStudents}
                      </div>
                    </div>
                    <div className="mt-2">
                      <span className="font-medium text-sm text-gray-600">{text[language].subjects}:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {exam.subjects.map((subject, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingExam(exam)
                        setFormData(exam)
                        setShowForm(true)
                      }}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700 bg-transparent">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
