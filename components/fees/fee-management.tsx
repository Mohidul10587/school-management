"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { DollarSign, Users, TrendingUp, AlertCircle, Plus, Edit, Eye, Download } from "lucide-react"

// Mock fee data with comprehensive details
const mockFeeStructure = [
  {
    id: 1,
    class: "Class 10",
    tuitionFee: 5000,
    admissionFee: 2000,
    transportFee: 1500,
    libraryFee: 500,
    examFee: 800,
    totalFee: 9800,
    dueDate: "2024-04-15",
    studentsEnrolled: 45,
  },
  {
    id: 2,
    class: "Class 9",
    tuitionFee: 4500,
    admissionFee: 2000,
    transportFee: 1500,
    libraryFee: 500,
    examFee: 700,
    totalFee: 9200,
    dueDate: "2024-04-15",
    studentsEnrolled: 52,
  },
  {
    id: 3,
    class: "Class 8",
    tuitionFee: 4000,
    admissionFee: 2000,
    transportFee: 1500,
    libraryFee: 500,
    examFee: 600,
    totalFee: 8600,
    dueDate: "2024-04-15",
    studentsEnrolled: 38,
  },
]

const mockPaymentData = [
  {
    id: 1,
    studentName: "আহমেদ রহমান",
    studentNameEn: "Ahmed Rahman",
    studentId: "STU001",
    class: "Class 10",
    totalFee: 9800,
    paidAmount: 9800,
    dueAmount: 0,
    status: "Paid",
    paymentDate: "2024-03-10",
    paymentMethod: "Bank Transfer",
  },
  {
    id: 2,
    studentName: "ফাতিমা খাতুন",
    studentNameEn: "Fatima Khatun",
    studentId: "STU002",
    class: "Class 10",
    totalFee: 9800,
    paidAmount: 5000,
    dueAmount: 4800,
    status: "Partial",
    paymentDate: "2024-03-05",
    paymentMethod: "Cash",
  },
  {
    id: 3,
    studentName: "মোহাম্মদ করিম",
    studentNameEn: "Mohammad Karim",
    studentId: "STU003",
    class: "Class 9",
    totalFee: 9200,
    paidAmount: 0,
    dueAmount: 9200,
    status: "Due",
    paymentDate: null,
    paymentMethod: null,
  },
]

export function FeeManagement() {
  const [feeStructure, setFeeStructure] = useState(mockFeeStructure)
  const [paymentData, setPaymentData] = useState(mockPaymentData)
  const [showFeeForm, setShowFeeForm] = useState(false)
  const [language, setLanguage] = useState<"en" | "bn">("en")
  const [activeTab, setActiveTab] = useState<"structure" | "payments" | "reports">("structure")

  const [feeFormData, setFeeFormData] = useState({
    class: "",
    tuitionFee: "",
    admissionFee: "",
    transportFee: "",
    libraryFee: "",
    examFee: "",
    dueDate: "",
  })

  const totalCollected = paymentData.reduce((sum, payment) => sum + payment.paidAmount, 0)
  const totalDue = paymentData.reduce((sum, payment) => sum + payment.dueAmount, 0)
  const paidStudents = paymentData.filter((p) => p.status === "Paid").length
  const dueStudents = paymentData.filter((p) => p.status === "Due").length

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-800"
      case "Partial":
        return "bg-yellow-100 text-yellow-800"
      case "Due":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const text = {
    en: {
      title: "Fee Management",
      subtitle: "Manage school fees and payment tracking",
      feeStructure: "Fee Structure",
      paymentTracking: "Payment Tracking",
      reports: "Reports",
      totalCollected: "Total Collected",
      totalDue: "Total Due",
      paidStudents: "Paid Students",
      dueStudents: "Due Students",
      addFeeStructure: "Add Fee Structure",
      class: "Class",
      tuitionFee: "Tuition Fee",
      admissionFee: "Admission Fee",
      transportFee: "Transport Fee",
      libraryFee: "Library Fee",
      examFee: "Exam Fee",
      totalFee: "Total Fee",
      dueDate: "Due Date",
      studentsEnrolled: "Students Enrolled",
      studentName: "Student Name",
      studentId: "Student ID",
      paidAmount: "Paid Amount",
      dueAmount: "Due Amount",
      status: "Status",
      paymentDate: "Payment Date",
      paymentMethod: "Payment Method",
      actions: "Actions",
      save: "Save",
      cancel: "Cancel",
      edit: "Edit",
      view: "View",
      download: "Download Report",
    },
    bn: {
      title: "ফি ব্যবস্থাপনা",
      subtitle: "স্কুল ফি এবং পেমেন্ট ট্র্যাকিং পরিচালনা করুন",
      feeStructure: "ফি কাঠামো",
      paymentTracking: "পেমেন্ট ট্র্যাকিং",
      reports: "রিপোর্ট",
      totalCollected: "মোট সংগৃহীত",
      totalDue: "মোট বকেয়া",
      paidStudents: "পেমেন্ট করা শিক্ষার্থী",
      dueStudents: "বকেয়া শিক্ষার্থী",
      addFeeStructure: "ফি কাঠামো যোগ করুন",
      class: "শ্রেণী",
      tuitionFee: "টিউশন ফি",
      admissionFee: "ভর্তি ফি",
      transportFee: "পরিবহন ফি",
      libraryFee: "লাইব্রেরি ফি",
      examFee: "পরীক্ষা ফি",
      totalFee: "মোট ফি",
      dueDate: "শেষ তারিখ",
      studentsEnrolled: "ভর্তি শিক্ষার্থী",
      studentName: "শিক্ষার্থীর নাম",
      studentId: "শিক্ষার্থী আইডি",
      paidAmount: "পরিশোধিত পরিমাণ",
      dueAmount: "বকেয়া পরিমাণ",
      status: "অবস্থা",
      paymentDate: "পেমেন্টের তারিখ",
      paymentMethod: "পেমেন্ট পদ্ধতি",
      actions: "কার্যক্রম",
      save: "সংরক্ষণ",
      cancel: "বাতিল",
      edit: "সম্পাদনা",
      view: "দেখুন",
      download: "রিপোর্ট ডাউনলোড",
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
          <Button className="bg-green-600 hover:bg-green-700">
            <Download className="w-4 h-4 mr-2" />
            {text[language].download}
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].totalCollected}</p>
                <p className="text-2xl font-bold text-green-600">৳{totalCollected.toLocaleString()}</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].totalDue}</p>
                <p className="text-2xl font-bold text-red-600">৳{totalDue.toLocaleString()}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].paidStudents}</p>
                <p className="text-2xl font-bold text-blue-600">{paidStudents}</p>
              </div>
              <Users className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].dueStudents}</p>
                <p className="text-2xl font-bold text-orange-600">{dueStudents}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
        <button
          onClick={() => setActiveTab("structure")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "structure" ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
          }`}
        >
          {text[language].feeStructure}
        </button>
        <button
          onClick={() => setActiveTab("payments")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "payments" ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
          }`}
        >
          {text[language].paymentTracking}
        </button>
        <button
          onClick={() => setActiveTab("reports")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "reports" ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
          }`}
        >
          {text[language].reports}
        </button>
      </div>

      {/* Fee Structure Tab */}
      {activeTab === "structure" && (
        <div className="space-y-6">
          <div className="flex justify-end">
            <Button onClick={() => setShowFeeForm(true)} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              {text[language].addFeeStructure}
            </Button>
          </div>

          {/* Add Fee Form */}
          {showFeeForm && (
            <Card>
              <CardHeader>
                <CardTitle>{text[language].addFeeStructure}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>{text[language].class}</Label>
                    <Select
                      value={feeFormData.class}
                      onValueChange={(value) => setFeeFormData({ ...feeFormData, class: value })}
                    >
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
                    <Label>{text[language].tuitionFee}</Label>
                    <Input
                      type="number"
                      value={feeFormData.tuitionFee}
                      onChange={(e) => setFeeFormData({ ...feeFormData, tuitionFee: e.target.value })}
                      placeholder="Enter tuition fee"
                    />
                  </div>
                  <div>
                    <Label>{text[language].admissionFee}</Label>
                    <Input
                      type="number"
                      value={feeFormData.admissionFee}
                      onChange={(e) => setFeeFormData({ ...feeFormData, admissionFee: e.target.value })}
                      placeholder="Enter admission fee"
                    />
                  </div>
                  <div>
                    <Label>{text[language].transportFee}</Label>
                    <Input
                      type="number"
                      value={feeFormData.transportFee}
                      onChange={(e) => setFeeFormData({ ...feeFormData, transportFee: e.target.value })}
                      placeholder="Enter transport fee"
                    />
                  </div>
                  <div>
                    <Label>{text[language].libraryFee}</Label>
                    <Input
                      type="number"
                      value={feeFormData.libraryFee}
                      onChange={(e) => setFeeFormData({ ...feeFormData, libraryFee: e.target.value })}
                      placeholder="Enter library fee"
                    />
                  </div>
                  <div>
                    <Label>{text[language].examFee}</Label>
                    <Input
                      type="number"
                      value={feeFormData.examFee}
                      onChange={(e) => setFeeFormData({ ...feeFormData, examFee: e.target.value })}
                      placeholder="Enter exam fee"
                    />
                  </div>
                  <div>
                    <Label>{text[language].dueDate}</Label>
                    <Input
                      type="date"
                      value={feeFormData.dueDate}
                      onChange={(e) => setFeeFormData({ ...feeFormData, dueDate: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 mt-4">
                  <Button variant="outline" onClick={() => setShowFeeForm(false)}>
                    {text[language].cancel}
                  </Button>
                  <Button className="bg-blue-600 hover:bg-blue-700">{text[language].save}</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Fee Structure Table */}
          <Card>
            <CardHeader>
              <CardTitle>{text[language].feeStructure}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-semibold">{text[language].class}</th>
                      <th className="text-left p-3 font-semibold">{text[language].tuitionFee}</th>
                      <th className="text-left p-3 font-semibold">{text[language].admissionFee}</th>
                      <th className="text-left p-3 font-semibold">{text[language].transportFee}</th>
                      <th className="text-left p-3 font-semibold">{text[language].libraryFee}</th>
                      <th className="text-left p-3 font-semibold">{text[language].examFee}</th>
                      <th className="text-left p-3 font-semibold">{text[language].totalFee}</th>
                      <th className="text-left p-3 font-semibold">{text[language].studentsEnrolled}</th>
                      <th className="text-left p-3 font-semibold">{text[language].actions}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {feeStructure.map((fee) => (
                      <tr key={fee.id} className="border-b hover:bg-gray-50">
                        <td className="p-3 font-medium">{fee.class}</td>
                        <td className="p-3">৳{fee.tuitionFee.toLocaleString()}</td>
                        <td className="p-3">৳{fee.admissionFee.toLocaleString()}</td>
                        <td className="p-3">৳{fee.transportFee.toLocaleString()}</td>
                        <td className="p-3">৳{fee.libraryFee.toLocaleString()}</td>
                        <td className="p-3">৳{fee.examFee.toLocaleString()}</td>
                        <td className="p-3 font-semibold text-blue-600">৳{fee.totalFee.toLocaleString()}</td>
                        <td className="p-3">{fee.studentsEnrolled}</td>
                        <td className="p-3">
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Payment Tracking Tab */}
      {activeTab === "payments" && (
        <Card>
          <CardHeader>
            <CardTitle>{text[language].paymentTracking}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3 font-semibold">{text[language].studentName}</th>
                    <th className="text-left p-3 font-semibold">{text[language].studentId}</th>
                    <th className="text-left p-3 font-semibold">{text[language].class}</th>
                    <th className="text-left p-3 font-semibold">{text[language].totalFee}</th>
                    <th className="text-left p-3 font-semibold">{text[language].paidAmount}</th>
                    <th className="text-left p-3 font-semibold">{text[language].dueAmount}</th>
                    <th className="text-left p-3 font-semibold">{text[language].status}</th>
                    <th className="text-left p-3 font-semibold">{text[language].paymentDate}</th>
                    <th className="text-left p-3 font-semibold">{text[language].actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {paymentData.map((payment) => (
                    <tr key={payment.id} className="border-b hover:bg-gray-50">
                      <td className="p-3">
                        <div>
                          <div className="font-medium">
                            {language === "bn" ? payment.studentName : payment.studentNameEn}
                          </div>
                        </div>
                      </td>
                      <td className="p-3 font-medium">{payment.studentId}</td>
                      <td className="p-3">{payment.class}</td>
                      <td className="p-3 font-semibold">৳{payment.totalFee.toLocaleString()}</td>
                      <td className="p-3 text-green-600 font-semibold">৳{payment.paidAmount.toLocaleString()}</td>
                      <td className="p-3 text-red-600 font-semibold">৳{payment.dueAmount.toLocaleString()}</td>
                      <td className="p-3">
                        <Badge className={getStatusColor(payment.status)}>{payment.status}</Badge>
                      </td>
                      <td className="p-3">{payment.paymentDate || "N/A"}</td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Reports Tab */}
      {activeTab === "reports" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Collection Report</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>March 2024</span>
                  <span className="font-semibold text-green-600">৳{totalCollected.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>February 2024</span>
                  <span className="font-semibold text-green-600">৳1,245,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>January 2024</span>
                  <span className="font-semibold text-green-600">৳1,180,000</span>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Outstanding Dues</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Class 10</span>
                  <span className="font-semibold text-red-600">৳{(totalDue * 0.4).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Class 9</span>
                  <span className="font-semibold text-red-600">৳{(totalDue * 0.35).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Class 8</span>
                  <span className="font-semibold text-red-600">৳{(totalDue * 0.25).toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
