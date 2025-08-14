"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CreditCard, Download, Calendar, DollarSign, AlertCircle, CheckCircle } from "lucide-react"

// Mock student fee data
const mockStudentFeeData = {
  studentInfo: {
    name: "আহমেদ রহমান",
    nameEn: "Ahmed Rahman",
    studentId: "STU001",
    class: "Class 10",
    section: "A",
    rollNumber: "01",
  },
  currentFees: {
    tuitionFee: 5000,
    admissionFee: 2000,
    transportFee: 1500,
    libraryFee: 500,
    examFee: 800,
    totalFee: 9800,
    paidAmount: 5000,
    dueAmount: 4800,
    dueDate: "2024-04-15",
    status: "Partial",
  },
  paymentHistory: [
    {
      id: 1,
      date: "2024-03-05",
      amount: 5000,
      method: "Bank Transfer",
      transactionId: "TXN001234",
      status: "Completed",
      description: "Partial payment - Tuition Fee",
    },
    {
      id: 2,
      date: "2024-02-10",
      amount: 9200,
      method: "Cash",
      transactionId: "TXN001123",
      status: "Completed",
      description: "Full payment - February fees",
    },
    {
      id: 3,
      date: "2024-01-15",
      amount: 9200,
      method: "Online Payment",
      transactionId: "TXN001012",
      status: "Completed",
      description: "Full payment - January fees",
    },
  ],
}

export function StudentFees() {
  const [language, setLanguage] = useState<"en" | "bn">("en")

  const text = {
    en: {
      title: "My Fees",
      subtitle: "View your fee details and payment history",
      currentFees: "Current Fees",
      paymentHistory: "Payment History",
      studentInfo: "Student Information",
      tuitionFee: "Tuition Fee",
      admissionFee: "Admission Fee",
      transportFee: "Transport Fee",
      libraryFee: "Library Fee",
      examFee: "Exam Fee",
      totalFee: "Total Fee",
      paidAmount: "Paid Amount",
      dueAmount: "Due Amount",
      dueDate: "Due Date",
      status: "Status",
      payNow: "Pay Now",
      downloadReceipt: "Download Receipt",
      date: "Date",
      amount: "Amount",
      method: "Payment Method",
      transactionId: "Transaction ID",
      description: "Description",
      makePayment: "Make Payment",
    },
    bn: {
      title: "আমার ফি",
      subtitle: "আপনার ফি বিবরণ এবং পেমেন্ট ইতিহাস দেখুন",
      currentFees: "বর্তমান ফি",
      paymentHistory: "পেমেন্ট ইতিহাস",
      studentInfo: "শিক্ষার্থীর তথ্য",
      tuitionFee: "টিউশন ফি",
      admissionFee: "ভর্তি ফি",
      transportFee: "পরিবহন ফি",
      libraryFee: "লাইব্রেরি ফি",
      examFee: "পরীক্ষা ফি",
      totalFee: "মোট ফি",
      paidAmount: "পরিশোধিত পরিমাণ",
      dueAmount: "বকেয়া পরিমাণ",
      dueDate: "শেষ তারিখ",
      status: "অবস্থা",
      payNow: "এখনই পরিশোধ করুন",
      downloadReceipt: "রসিদ ডাউনলোড",
      date: "তারিখ",
      amount: "পরিমাণ",
      method: "পেমেন্ট পদ্ধতি",
      transactionId: "লেনদেন আইডি",
      description: "বিবরণ",
      makePayment: "পেমেন্ট করুন",
    },
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-800"
      case "Partial":
        return "bg-yellow-100 text-yellow-800"
      case "Due":
        return "bg-red-100 text-red-800"
      case "Completed":
        return "bg-green-100 text-green-800"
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
            {text[language].downloadReceipt}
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
                {language === "bn" ? mockStudentFeeData.studentInfo.name : mockStudentFeeData.studentInfo.nameEn}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Student ID</p>
              <p className="font-semibold">{mockStudentFeeData.studentInfo.studentId}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Class & Section</p>
              <p className="font-semibold">
                {mockStudentFeeData.studentInfo.class} - {mockStudentFeeData.studentInfo.section}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Roll Number</p>
              <p className="font-semibold">{mockStudentFeeData.studentInfo.rollNumber}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fee Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].totalFee}</p>
                <p className="text-2xl font-bold text-blue-600">
                  ৳{mockStudentFeeData.currentFees.totalFee.toLocaleString()}
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].paidAmount}</p>
                <p className="text-2xl font-bold text-green-600">
                  ৳{mockStudentFeeData.currentFees.paidAmount.toLocaleString()}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].dueAmount}</p>
                <p className="text-2xl font-bold text-red-600">
                  ৳{mockStudentFeeData.currentFees.dueAmount.toLocaleString()}
                </p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].dueDate}</p>
                <p className="text-lg font-bold text-orange-600">{mockStudentFeeData.currentFees.dueDate}</p>
              </div>
              <Calendar className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Current Fees Breakdown */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{text[language].currentFees}</CardTitle>
            <div className="flex gap-2">
              <Badge className={getStatusColor(mockStudentFeeData.currentFees.status)}>
                {mockStudentFeeData.currentFees.status}
              </Badge>
              {mockStudentFeeData.currentFees.dueAmount > 0 && (
                <Button className="bg-green-600 hover:bg-green-700">
                  <CreditCard className="w-4 h-4 mr-2" />
                  {text[language].payNow}
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium">{text[language].tuitionFee}</span>
                  <span className="font-semibold">৳{mockStudentFeeData.currentFees.tuitionFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium">{text[language].admissionFee}</span>
                  <span className="font-semibold">৳{mockStudentFeeData.currentFees.admissionFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium">{text[language].transportFee}</span>
                  <span className="font-semibold">৳{mockStudentFeeData.currentFees.transportFee.toLocaleString()}</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium">{text[language].libraryFee}</span>
                  <span className="font-semibold">৳{mockStudentFeeData.currentFees.libraryFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium">{text[language].examFee}</span>
                  <span className="font-semibold">৳{mockStudentFeeData.currentFees.examFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-t-2 border-gray-300 font-bold text-lg">
                  <span>{text[language].totalFee}</span>
                  <span className="text-blue-600">৳{mockStudentFeeData.currentFees.totalFee.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment History */}
      <Card>
        <CardHeader>
          <CardTitle>{text[language].paymentHistory}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3 font-semibold">{text[language].date}</th>
                  <th className="text-left p-3 font-semibold">{text[language].amount}</th>
                  <th className="text-left p-3 font-semibold">{text[language].method}</th>
                  <th className="text-left p-3 font-semibold">{text[language].transactionId}</th>
                  <th className="text-left p-3 font-semibold">{text[language].status}</th>
                  <th className="text-left p-3 font-semibold">{text[language].description}</th>
                </tr>
              </thead>
              <tbody>
                {mockStudentFeeData.paymentHistory.map((payment) => (
                  <tr key={payment.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{payment.date}</td>
                    <td className="p-3 font-semibold text-green-600">৳{payment.amount.toLocaleString()}</td>
                    <td className="p-3">{payment.method}</td>
                    <td className="p-3 font-mono text-sm">{payment.transactionId}</td>
                    <td className="p-3">
                      <Badge className={getStatusColor(payment.status)}>{payment.status}</Badge>
                    </td>
                    <td className="p-3 text-sm text-gray-600">{payment.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
