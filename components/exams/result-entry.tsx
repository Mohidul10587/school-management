"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Save, Calculator, FileText, Users } from "lucide-react"

// Mock student results data
const mockStudentResults = [
  {
    id: 1,
    studentId: "STU001",
    name: "আহমেদ রহমান",
    nameEn: "Ahmed Rahman",
    rollNumber: "01",
    subjects: {
      Mathematics: { marks: 85, totalMarks: 100, grade: "A+" },
      Physics: { marks: 78, totalMarks: 100, grade: "A" },
      Chemistry: { marks: 82, totalMarks: 100, grade: "A+" },
      Biology: { marks: 90, totalMarks: 100, grade: "A+" },
      English: { marks: 75, totalMarks: 100, grade: "A" },
    },
    totalMarks: 410,
    percentage: 82,
    grade: "A+",
    position: 3,
  },
  {
    id: 2,
    studentId: "STU002",
    name: "ফাতিমা খাতুন",
    nameEn: "Fatima Khatun",
    rollNumber: "02",
    subjects: {
      Mathematics: { marks: 92, totalMarks: 100, grade: "A+" },
      Physics: { marks: 88, totalMarks: 100, grade: "A+" },
      Chemistry: { marks: 85, totalMarks: 100, grade: "A+" },
      Biology: { marks: 95, totalMarks: 100, grade: "A+" },
      English: { marks: 80, totalMarks: 100, grade: "A+" },
    },
    totalMarks: 440,
    percentage: 88,
    grade: "A+",
    position: 1,
  },
  {
    id: 3,
    studentId: "STU003",
    name: "মোহাম্মদ করিম",
    nameEn: "Mohammad Karim",
    rollNumber: "03",
    subjects: {
      Mathematics: { marks: 70, totalMarks: 100, grade: "A" },
      Physics: { marks: 65, totalMarks: 100, grade: "A-" },
      Chemistry: { marks: 72, totalMarks: 100, grade: "A" },
      Biology: { marks: 68, totalMarks: 100, grade: "A-" },
      English: { marks: 78, totalMarks: 100, grade: "A" },
    },
    totalMarks: 353,
    percentage: 70.6,
    grade: "A",
    position: 8,
  },
]

export function ResultEntry() {
  const [selectedExam, setSelectedExam] = useState("")
  const [selectedClass, setSelectedClass] = useState("")
  const [selectedSubject, setSelectedSubject] = useState("")
  const [students, setStudents] = useState(mockStudentResults)
  const [language, setLanguage] = useState<"en" | "bn">("en")

  const handleMarksChange = (studentId: number, subject: string, marks: number) => {
    setStudents(
      students.map((student) => {
        if (student.id === studentId) {
          const updatedSubjects = {
            ...student.subjects,
            [subject]: {
              ...student.subjects[subject as keyof typeof student.subjects],
              marks: marks,
              grade: calculateGrade(marks),
            },
          }

          const totalMarks = Object.values(updatedSubjects).reduce((sum, subj) => sum + subj.marks, 0)
          const percentage = (totalMarks / (Object.keys(updatedSubjects).length * 100)) * 100

          return {
            ...student,
            subjects: updatedSubjects,
            totalMarks,
            percentage: Math.round(percentage * 10) / 10,
            grade: calculateGrade(percentage),
          }
        }
        return student
      }),
    )
  }

  const calculateGrade = (percentage: number): string => {
    if (percentage >= 80) return "A+"
    if (percentage >= 70) return "A"
    if (percentage >= 60) return "A-"
    if (percentage >= 50) return "B"
    if (percentage >= 40) return "C"
    if (percentage >= 33) return "D"
    return "F"
  }

  const text = {
    en: {
      title: "Result Entry",
      subtitle: "Enter and manage student examination results",
      selectExam: "Select Exam",
      selectClass: "Select Class",
      selectSubject: "Select Subject",
      studentName: "Student Name",
      rollNumber: "Roll Number",
      marks: "Marks",
      grade: "Grade",
      totalMarks: "Total Marks",
      percentage: "Percentage",
      position: "Position",
      saveResults: "Save Results",
      publishResults: "Publish Results",
      studentsEntered: "Students with Results",
      averageMarks: "Average Marks",
      highestMarks: "Highest Marks",
    },
    bn: {
      title: "ফলাফল এন্ট্রি",
      subtitle: "শিক্ষার্থীদের পরীক্ষার ফলাফল প্রবেশ এবং পরিচালনা করুন",
      selectExam: "পরীক্ষা নির্বাচন করুন",
      selectClass: "শ্রেণী নির্বাচন করুন",
      selectSubject: "বিষয় নির্বাচন করুন",
      studentName: "শিক্ষার্থীর নাম",
      rollNumber: "রোল নম্বর",
      marks: "নম্বর",
      grade: "গ্রেড",
      totalMarks: "মোট নম্বর",
      percentage: "শতাংশ",
      position: "অবস্থান",
      saveResults: "ফলাফল সংরক্ষণ",
      publishResults: "ফলাফল প্রকাশ",
      studentsEntered: "ফলাফল সহ শিক্ষার্থী",
      averageMarks: "গড় নম্বর",
      highestMarks: "সর্বোচ্চ নম্বর",
    },
  }

  const averageMarks = students.reduce((sum, student) => sum + student.percentage, 0) / students.length
  const highestMarks = Math.max(...students.map((student) => student.percentage))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{text[language].title}</h1>
          <p className="text-gray-600">{text[language].subtitle}</p>
        </div>
        <Select value={language} onValueChange={(value: "en" | "bn") => setLanguage(value)}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="bn">বাংলা</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].studentsEntered}</p>
                <p className="text-2xl font-bold text-blue-600">{students.length}</p>
              </div>
              <Users className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].averageMarks}</p>
                <p className="text-2xl font-bold text-green-600">{averageMarks.toFixed(1)}%</p>
              </div>
              <Calculator className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].highestMarks}</p>
                <p className="text-2xl font-bold text-purple-600">{highestMarks}%</p>
              </div>
              <FileText className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">A+ Students</p>
                <p className="text-2xl font-bold text-yellow-600">{students.filter((s) => s.grade === "A+").length}</p>
              </div>
              <Badge className="w-8 h-8 bg-yellow-100 text-yellow-600 flex items-center justify-center">A+</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Section */}
      <Card>
        <CardHeader>
          <CardTitle>Select Exam and Class</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>{text[language].selectExam}</Label>
              <Select value={selectedExam} onValueChange={setSelectedExam}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose exam" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="first-term">First Term Examination</SelectItem>
                  <SelectItem value="mid-term">Mid-term Assessment</SelectItem>
                  <SelectItem value="annual">Annual Examination</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>{text[language].selectClass}</Label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="class-10">Class 10</SelectItem>
                  <SelectItem value="class-9">Class 9</SelectItem>
                  <SelectItem value="class-8">Class 8</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>{text[language].selectSubject}</Label>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mathematics">Mathematics</SelectItem>
                  <SelectItem value="physics">Physics</SelectItem>
                  <SelectItem value="chemistry">Chemistry</SelectItem>
                  <SelectItem value="biology">Biology</SelectItem>
                  <SelectItem value="english">English</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Entry Table */}
      <Card>
        <CardHeader>
          <CardTitle>Student Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3 font-semibold">{text[language].rollNumber}</th>
                  <th className="text-left p-3 font-semibold">{text[language].studentName}</th>
                  <th className="text-left p-3 font-semibold">Mathematics</th>
                  <th className="text-left p-3 font-semibold">Physics</th>
                  <th className="text-left p-3 font-semibold">Chemistry</th>
                  <th className="text-left p-3 font-semibold">Biology</th>
                  <th className="text-left p-3 font-semibold">English</th>
                  <th className="text-left p-3 font-semibold">{text[language].totalMarks}</th>
                  <th className="text-left p-3 font-semibold">{text[language].percentage}</th>
                  <th className="text-left p-3 font-semibold">{text[language].grade}</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id} className="border-b hover:bg-gray-50">
                    <td className="p-3 font-medium">{student.rollNumber}</td>
                    <td className="p-3">
                      <div>
                        <div className="font-medium">{language === "bn" ? student.name : student.nameEn}</div>
                        <div className="text-sm text-gray-500">{student.studentId}</div>
                      </div>
                    </td>
                    {Object.entries(student.subjects).map(([subject, data]) => (
                      <td key={subject} className="p-3">
                        <div className="flex flex-col gap-1">
                          <Input
                            type="number"
                            min="0"
                            max="100"
                            value={data.marks}
                            onChange={(e) =>
                              handleMarksChange(student.id, subject, Number.parseInt(e.target.value) || 0)
                            }
                            className="w-16 h-8 text-center"
                          />
                          <Badge variant="outline" className="text-xs w-fit">
                            {data.grade}
                          </Badge>
                        </div>
                      </td>
                    ))}
                    <td className="p-3 font-semibold text-blue-600">{student.totalMarks}</td>
                    <td className="p-3 font-semibold text-green-600">{student.percentage}%</td>
                    <td className="p-3">
                      <Badge
                        className={`${
                          student.grade === "A+"
                            ? "bg-green-100 text-green-800"
                            : student.grade === "A"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {student.grade}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-end gap-4 mt-6">
            <Button variant="outline">
              <Save className="w-4 h-4 mr-2" />
              {text[language].saveResults}
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <FileText className="w-4 h-4 mr-2" />
              {text[language].publishResults}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
