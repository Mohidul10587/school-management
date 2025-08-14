// Database Models and Types for School Management System

export interface User {
  _id: string
  name: string
  email: string
  passwordHash: string
  role: "admin" | "teacher" | "student" | "parent"
  profileImage?: string
  contactInfo: {
    phone: string
    address: string
  }
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface StudentProfile {
  _id: string
  userId: string // ref: User
  rollNumber: string
  classId: string // ref: Class
  section: string
  admissionDate: Date
  dateOfBirth: Date
  guardianInfo: {
    fatherName: string
    motherName: string
    guardianPhone: string
    emergencyContact: string
  }
  parentId?: string // ref: User (parent)
}

export interface TeacherProfile {
  _id: string
  userId: string // ref: User
  employeeId: string
  subjects: string[] // ref: Subject
  classes: string[] // ref: Class
  qualification: string
  experience: number
  joiningDate: Date
}

export interface Class {
  _id: string
  name: string // e.g., "Class 10"
  section: string // e.g., "A", "B"
  subjects: string[] // ref: Subject
  teacherId: string // ref: User (teacher)
  students: string[] // ref: User (students)
  academicYear: string
}

export interface Subject {
  _id: string
  name: string
  code: string
  classId: string // ref: Class
  teacherId: string // ref: User (teacher)
  description?: string
}

export interface Attendance {
  _id: string
  studentId: string // ref: User
  classId: string // ref: Class
  date: Date
  status: "present" | "absent" | "late"
  markedBy: string // ref: User (teacher)
  remarks?: string
}

export interface Exam {
  _id: string
  title: string
  classId: string // ref: Class
  subjectId: string // ref: Subject
  date: Date
  duration: number // in minutes
  totalMarks: number
  type: "online" | "offline"
  status: "scheduled" | "ongoing" | "completed"
  questions?: ExamQuestion[]
}

export interface ExamQuestion {
  _id: string
  question: string
  type: "mcq" | "short" | "long"
  options?: string[] // for MCQ
  correctAnswer?: string
  marks: number
}

export interface Result {
  _id: string
  studentId: string // ref: User
  examId: string // ref: Exam
  answers: ExamAnswer[]
  marksObtained: number
  grade: string
  percentage: number
  submittedAt: Date
  evaluatedBy?: string // ref: User (teacher)
}

export interface ExamAnswer {
  questionId: string
  answer: string
  marksAwarded?: number
}

export interface FeeInvoice {
  _id: string
  studentId: string // ref: User
  invoiceNumber: string
  amount: number
  dueDate: Date
  status: "paid" | "unpaid" | "partial" | "overdue"
  paymentDate?: Date
  paymentMethod?: string
  transactionId?: string
  description: string
}

export interface LibraryBook {
  _id: string
  title: string
  author: string
  isbn: string
  category: string
  totalCopies: number
  availableCopies: number
  status: "available" | "issued"
  issuedTo?: string // ref: User
  issueDate?: Date
  returnDate?: Date
  fine?: number
}

export interface Notice {
  _id: string
  title: string
  content: string
  targetRole: ("admin" | "teacher" | "student" | "parent")[]
  targetClass?: string[] // ref: Class (optional)
  publishedBy: string // ref: User
  publishedAt: Date
  isActive: boolean
  attachments?: string[]
}

export interface ChatMessage {
  _id: string
  fromUserId: string // ref: User
  toUserId?: string // ref: User (for direct messages)
  groupId?: string // for group chats
  message: string
  attachments?: string[]
  timestamp: Date
  isRead: boolean
  messageType: "text" | "file" | "image"
}

export interface Settings {
  _id: string
  schoolName: string
  logo?: string
  primaryColor: string
  secondaryColor: string
  sessionYear: string
  contact: {
    phone: string
    email: string
    address: string
  }
  socialLinks?: {
    website?: string
    facebook?: string
    twitter?: string
  }
  academicCalendar: {
    sessionStart: Date
    sessionEnd: Date
    holidays: Holiday[]
  }
}

export interface Holiday {
  name: string
  date: Date
  type: "national" | "religious" | "school"
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  message: string
  error?: string
}

// Form Types
export interface LoginForm {
  email: string
  password: string
  role: "admin" | "teacher" | "student" | "parent"
}

export interface StudentRegistrationForm {
  name: string
  email: string
  rollNumber: string
  classId: string
  section: string
  dateOfBirth: string
  guardianInfo: {
    fatherName: string
    motherName: string
    guardianPhone: string
    emergencyContact: string
  }
  address: string
}
