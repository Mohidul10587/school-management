"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Trophy, TrendingUp, Award, BookOpen, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

// Mock student result data
const mockStudentData = {
  studentInfo: {
    name: "আহমেদ রহমান",
    nameEn: "Ahmed Rahman",
    studentId: "STU001",
    class: "Class 10",
    section: "A",
    rollNumber: "01",
  },
  examResults: [
    {
      examName: "First Term Examination",
      examNameBn: "প্রথম সাময়িক পরীক্ষা",
      date: "2024-03-15",
      subjects: [
        { name: "Mathematics", nameBn: "গণিত", marks: 85, totalMarks: 100, grade: "A+", gpa: 5.0 },
        { name: "Physics", nameBn: "পদার্থবিজ্ঞান", marks: 78, totalMarks: 100, grade: "A", gpa: 4.0 },
        { name: "Chemistry", nameBn: "রসায়ন", marks: 82, totalMarks: 100, grade: "A+", gpa: 5.0 },
        { name: "Biology", nameBn: "জীববিজ্ঞান", marks: 90, totalMarks: 100, grade: "A+", gpa: 5.0 },
        { name: "English", nameBn: "ইংরেজি", marks: 75, totalMarks: 100, grade: "A", gpa: 4.0 },
      ],
      totalMarks: 410,
      totalPossible: 500,
      percentage: 82,
      cgpa: 4.6,
      grade: "A+",
      position: 3,
      totalStudents: 45,
    },
    {
      examName: "Mid-term Assessment",
      examNameBn: "মধ্যবর্তী মূল্যায়ন",
      date: "2024-02-20",
      subjects: [
        { name: "Mathematics", nameBn: "গণিত", marks: 88, totalMarks: 100, grade: "A+", gpa: 5.0 },
        { name: "Physics", nameBn: "পদার্থবিজ্ঞান", marks: 80, totalMarks: 100, grade: "A+", gpa: 5.0 },
        { name: "Chemistry", nameBn: "রসায়ন", marks: 85, totalMarks: 100, grade: "A+", gpa: 5.0 },
        { name: "Biology", nameBn: "জীববিজ্ঞান", marks: 92, totalMarks: 100, grade: "A+", gpa: 5.0 },
        { name: "English", nameBn: "ইংরেজি", marks: 78, totalMarks: 100, grade: "A", gpa: 4.0 },
      ],
      totalMarks: 423,
      totalPossible: 500,
      percentage: 84.6,
      cgpa: 4.8,
      grade: "A+",
      position: 2,
      totalStudents: 45,
    },
  ],
}

export function StudentResults() {
  const [selectedExam, setSelectedExam] = useState(mockStudentData.examResults[0])
  const [language, setLanguage] = useState<"en" | "bn">("en")

  const text = {
    en: {
      title: "My Results",
      subtitle: "View your examination results and academic progress",
      selectExam: "Select Exam",
      studentInfo: "Student Information",
      examResults: "Exam Results",
      subject: "Subject",
      marks: "Marks",
      grade: "Grade",
      gpa: "GPA",
      totalMarks: "Total Marks",
      percentage: "Percentage",
      cgpa: "CGPA",
      position: "Position",
      downloadReport: "Download Report Card",
      performance: "Performance Overview",
      improvement: "Areas for Improvement",
    },
    bn: {
      title: "আমার ফলাফল",
      subtitle: "আপনার পরীক্ষার ফলাফল এবং একাডেমিক অগ্রগতি দেখুন",
      selectExam: "পরীক্ষা নির্বাচন করুন",
      studentInfo: "শিক্ষার্থীর তথ্য",
      examResults: "পরীক্ষার ফলাফল",
      subject: "বিষয়",
      marks: "নম্বর",
      grade: "গ্রেড",
      gpa: "জিপিএ",
      totalMarks: "মোট নম্বর",
      percentage: "শতাংশ",
      cgpa: "সিজিপিএ",
      position: "অবস্থান",
      downloadReport: "রিপোর্ট কার্ড ডাউনলোড",
      performance: "কর্মক্ষমতার সংক্ষিপ্তসার",
      improvement: "উন্নতির ক্ষেত্র",
    },
  }

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A+":
        return "bg-green-100 text-green-800"
      case "A":
        return "bg-blue-100 text-blue-800"
      case "A-":
        return "bg-cyan-100 text-cyan-800"
      case "B":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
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
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Download className="w-4 h-4 mr-2" />
            {text[language].downloadReport}
          </Button>
        </div>
      </div>

      {/* Student Info Card */}
      <Card>
        <CardHeader>
          <CardTitle>{text[language].studentInfo}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-600">Name</p>
              <p className="font-semibold">
                {language === "bn" ? mockStudentData.studentInfo.name : mockStudentData.studentInfo.nameEn}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Student ID</p>
              <p className="font-semibold">{mockStudentData.studentInfo.studentId}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Class & Section</p>
              <p className="font-semibold">
                {mockStudentData.studentInfo.class} - {mockStudentData.studentInfo.section}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Roll Number</p>
              <p className="font-semibold">{mockStudentData.studentInfo.rollNumber}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Exam Selection */}
      <Card>
        <CardHeader>
          <CardTitle>{text[language].selectExam}</CardTitle>
        </CardHeader>
        <CardContent>
          <Select
            value={selectedExam.examName}
            onValueChange={(value) => {
              const exam = mockStudentData.examResults.find((e) => e.examName === value)
              if (exam) setSelectedExam(exam)
            }}
          >
            <SelectTrigger className="w-full md:w-96">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {mockStudentData.examResults.map((exam) => (
                <SelectItem key={exam.examName} value={exam.examName}>
                  {language === "bn" && exam.examNameBn ? exam.examNameBn : exam.examName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].totalMarks}</p>
                <p className="text-2xl font-bold text-blue-600">
                  {selectedExam.totalMarks}/{selectedExam.totalPossible}
                </p>
              </div>
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].percentage}</p>
                <p className="text-2xl font-bold text-green-600">{selectedExam.percentage}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].cgpa}</p>
                <p className="text-2xl font-bold text-purple-600">{selectedExam.cgpa}</p>
              </div>
              <Award className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].position}</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {selectedExam.position}/{selectedExam.totalStudents}
                </p>
              </div>
              <Trophy className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subject-wise Results */}
      <Card>
        <CardHeader>
          <CardTitle>{text[language].examResults}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4 font-semibold">{text[language].subject}</th>
                  <th className="text-left p-4 font-semibold">{text[language].marks}</th>
                  <th className="text-left p-4 font-semibold">{text[language].grade}</th>
                  <th className="text-left p-4 font-semibold">{text[language].gpa}</th>
                </tr>
              </thead>
              <tbody>
                {selectedExam.subjects.map((subject, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-4 font-medium">{language === "bn" ? subject.nameBn : subject.name}</td>
                    <td className="p-4">
                      <span className="font-semibold text-blue-600">{subject.marks}</span>
                      <span className="text-gray-500">/{subject.totalMarks}</span>
                    </td>
                    <td className="p-4">
                      <Badge className={getGradeColor(subject.grade)}>{subject.grade}</Badge>
                    </td>
                    <td className="p-4 font-semibold text-green-600">{subject.gpa}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 bg-gray-50">
                  <td className="p-4 font-bold">Total</td>
                  <td className="p-4 font-bold text-blue-600">
                    {selectedExam.totalMarks}/{selectedExam.totalPossible}
                  </td>
                  <td className="p-4">
                    <Badge className={getGradeColor(selectedExam.grade)}>{selectedExam.grade}</Badge>
                  </td>
                  <td className="p-4 font-bold text-green-600">{selectedExam.cgpa}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Performance Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-green-600">{text[language].performance}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Excellent Performance</span>
                <Badge className="bg-green-100 text-green-800">Biology (90)</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Strong Performance</span>
                <Badge className="bg-blue-100 text-blue-800">Mathematics (85)</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Good Performance</span>
                <Badge className="bg-cyan-100 text-cyan-800">Chemistry (82)</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-orange-600">{text[language].improvement}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Focus on English</span>
                <Badge className="bg-orange-100 text-orange-800">75 marks</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Improve Physics</span>
                <Badge className="bg-yellow-100 text-yellow-800">78 marks</Badge>
              </div>
              <div className="text-sm text-gray-600 mt-4">
                <p>Recommendation: Focus more on English grammar and Physics numerical problems.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
