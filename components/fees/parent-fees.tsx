"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CreditCard, Users, DollarSign, AlertCircle, CheckCircle } from "lucide-react"

// Mock parent fee data for multiple children
const mockParentFeeData = {
  parentInfo: {
    name: "মোহাম্মদ আলী",
    nameEn: "Mohammad Ali",
    parentId: "PAR001",
    phone: "+880 1712-345678",
    email: "mohammad.ali@email.com",
  },
  children: [
    {
      id: 1,
      name: "আহমেদ রহমান",
      nameEn: "Ahmed Rahman",
      studentId: "STU001",
      class: "Class 10",
      section: "A",
      rollNumber: "01",
      currentFees: {
        totalFee: 9800,
        paidAmount: 5000,
        dueAmount: 4800,
        dueDate: "2024-04-15",
        status: "Partial",
      },
    },
    {
      id: 2,
      name: "ফাতিমা রহমান",
      nameEn: "Fatima Rahman",
      studentId: "STU015",
      class: "Class 8",
      section: "B",
      rollNumber: "15",
      currentFees: {
        totalFee: 8600,
        paidAmount: 8600,
        dueAmount: 0,
        dueDate: "2024-04-15",
        status: "Paid",
      },
    },
  ],
  paymentHistory: [
    {
      id: 1,
      studentName: "আহমেদ রহমান",
      studentNameEn: "Ahmed Rahman",
      date: "2024-03-05",
      amount: 5000,
      method: "Bank Transfer",
      transactionId: "TXN001234",
      status: "Completed",
      description: "Partial payment - Tuition Fee",
    },
    {
      id: 2,
      studentName: "ফাতিমা রহমান",
      studentNameEn: "Fatima Rahman",
      date: "2024-03-01",
      amount: 8600,
      method: "Online Payment",
      transactionId: "TXN001235",
      status: "Completed",
      description: "Full payment - March fees",
    },
  ],
}

export function ParentFees() {
  const [language, setLanguage] = useState<"en" | "bn">("en")
  const [selectedChild, setSelectedChild] = useState(mockParentFeeData.children[0])

  const totalDue = mockParentFeeData.children.reduce((sum, child) => sum + child.currentFees.dueAmount, 0)
  const totalPaid = mockParentFeeData.children.reduce((sum, child) => sum + child.currentFees.paidAmount, 0)

  const text = {
    en: {
      title: "Children's Fees",
      subtitle: "Monitor and manage your children's school fees",
      parentInfo: "Parent Information",
      childrenOverview: "Children Overview",
      paymentHistory: "Payment History",
      selectChild: "Select Child",
      totalDue: "Total Due",
      totalPaid: "Total Paid",
      childrenCount: "Children",
      pendingPayments: "Pending Payments",
      studentName: "Student Name",
      class: "Class",
      totalFee: "Total Fee",
      paidAmount: "Paid Amount",
      dueAmount: "Due Amount",
      status: "Status",
      dueDate: "Due Date",
      payNow: "Pay Now",
      payAll: "Pay All Due",
      downloadReceipt: "Download Receipt",
      date: "Date",
      amount: "Amount",
      method: "Payment Method",
      transactionId: "Transaction ID",
      description: "Description",
    },
    bn: {
      title: "সন্তানদের ফি",
      subtitle: "আপনার সন্তানদের স্কুল ফি পর্যবেক্ষণ এবং পরিচালনা করুন",
      parentInfo: "অভিভাবকের তথ্য",
      childrenOverview: "সন্তানদের সংক্ষিপ্তসার",
      paymentHistory: "পেমেন্ট ইতিহাস",
      selectChild: "সন্তান নির্বাচন করুন",
      totalDue: "মোট বকেয়া",
      totalPaid: "মোট পরিশোধিত",
      childrenCount: "সন্তান",
      pendingPayments: "অমীমাংসিত পেমেন্ট",
      studentName: "শিক্ষার্থীর নাম",
      class: "শ্রেণী",
      totalFee: "মোট ফি",
      paidAmount: "পরিশোধিত পরিমাণ",
      dueAmount: "বকেয়া পরিমাণ",
      status: "অবস্থা",
      dueDate: "শেষ তারিখ",
      payNow: "এখনই পরিশোধ করুন",
      payAll: "সব বকেয়া পরিশোধ করুন",
      downloadReceipt: "রসিদ ডাউনলোড",
      date: "তারিখ",
      amount: "পরিমাণ",
      method: "পেমেন্ট পদ্ধতি",
      transactionId: "লেনদেন আইডি",
      description: "বিবরণ",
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
          {totalDue > 0 && (
            <Button className="bg-green-600 hover:bg-green-700">
              <CreditCard className="w-4 h-4 mr-2" />
              {text[language].payAll}
            </Button>
          )}
        </div>
      </div>

      {/* Parent Info Card */}
      <Card>
        <CardHeader>
          <CardTitle>{text[language].parentInfo}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-600">Name</p>
              <p className="font-semibold">
                {language === "bn" ? mockParentFeeData.parentInfo.name : mockParentFeeData.parentInfo.nameEn}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Parent ID</p>
              <p className="font-semibold">{mockParentFeeData.parentInfo.parentId}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Phone</p>
              <p className="font-semibold">{mockParentFeeData.parentInfo.phone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-semibold">{mockParentFeeData.parentInfo.email}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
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
                <p className="text-sm font-medium text-gray-600">{text[language].totalPaid}</p>
                <p className="text-2xl font-bold text-green-600">৳{totalPaid.toLocaleString()}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].childrenCount}</p>
                <p className="text-2xl font-bold text-blue-600">{mockParentFeeData.children.length}</p>
              </div>
              <Users className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{text[language].pendingPayments}</p>
                <p className="text-2xl font-bold text-orange-600">
                  {mockParentFeeData.children.filter((child) => child.currentFees.dueAmount > 0).length}
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Children Overview */}
      <Card>
        <CardHeader>
          <CardTitle>{text[language].childrenOverview}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3 font-semibold">{text[language].studentName}</th>
                  <th className="text-left p-3 font-semibold">{text[language].class}</th>
                  <th className="text-left p-3 font-semibold">{text[language].totalFee}</th>
                  <th className="text-left p-3 font-semibold">{text[language].paidAmount}</th>
                  <th className="text-left p-3 font-semibold">{text[language].dueAmount}</th>
                  <th className="text-left p-3 font-semibold">{text[language].status}</th>
                  <th className="text-left p-3 font-semibold">{text[language].dueDate}</th>
                  <th className="text-left p-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockParentFeeData.children.map((child) => (
                  <tr key={child.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">
                      <div>
                        <div className="font-medium">{language === "bn" ? child.name : child.nameEn}</div>
                        <div className="text-sm text-gray-500">{child.studentId}</div>
                      </div>
                    </td>
                    <td className="p-3">
                      {child.class} - {child.section}
                    </td>
                    <td className="p-3 font-semibold">৳{child.currentFees.totalFee.toLocaleString()}</td>
                    <td className="p-3 text-green-600 font-semibold">
                      ৳{child.currentFees.paidAmount.toLocaleString()}
                    </td>
                    <td className="p-3 text-red-600 font-semibold">৳{child.currentFees.dueAmount.toLocaleString()}</td>
                    <td className="p-3">
                      <Badge className={getStatusColor(child.currentFees.status)}>{child.currentFees.status}</Badge>
                    </td>
                    <td className="p-3">{child.currentFees.dueDate}</td>
                    <td className="p-3">
                      {child.currentFees.dueAmount > 0 && (
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          <CreditCard className="w-4 h-4 mr-1" />
                          {text[language].payNow}
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
                  <th className="text-left p-3 font-semibold">{text[language].studentName}</th>
                  <th className="text-left p-3 font-semibold">{text[language].date}</th>
                  <th className="text-left p-3 font-semibold">{text[language].amount}</th>
                  <th className="text-left p-3 font-semibold">{text[language].method}</th>
                  <th className="text-left p-3 font-semibold">{text[language].transactionId}</th>
                  <th className="text-left p-3 font-semibold">{text[language].status}</th>
                  <th className="text-left p-3 font-semibold">{text[language].description}</th>
                </tr>
              </thead>
              <tbody>
                {mockParentFeeData.paymentHistory.map((payment) => (
                  <tr key={payment.id} className="border-b hover:bg-gray-50">
                    <td className="p-3 font-medium">
                      {language === "bn" ? payment.studentName : payment.studentNameEn}
                    </td>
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
