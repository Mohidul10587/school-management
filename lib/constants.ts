// Constants for School Management System

export const USER_ROLES = {
  ADMIN: "admin",
  TEACHER: "teacher",
  STUDENT: "student",
  PARENT: "parent",
} as const

export const ATTENDANCE_STATUS = {
  PRESENT: "present",
  ABSENT: "absent",
  LATE: "late",
} as const

export const EXAM_TYPES = {
  ONLINE: "online",
  OFFLINE: "offline",
} as const

export const EXAM_STATUS = {
  SCHEDULED: "scheduled",
  ONGOING: "ongoing",
  COMPLETED: "completed",
} as const

export const FEE_STATUS = {
  PAID: "paid",
  UNPAID: "unpaid",
  PARTIAL: "partial",
  OVERDUE: "overdue",
} as const

export const QUESTION_TYPES = {
  MCQ: "mcq",
  SHORT: "short",
  LONG: "long",
} as const

export const MESSAGE_TYPES = {
  TEXT: "text",
  FILE: "file",
  IMAGE: "image",
} as const

// Navigation Routes
export const ROUTES = {
  HOME: "/",

  // Admin Routes
  ADMIN_LOGIN: "/admin/login",
  ADMIN_DASHBOARD: "/admin/dashboard",
  ADMIN_CLASSES: "/admin/classes",
  ADMIN_SUBJECTS: "/admin/subjects",
  ADMIN_STUDENTS: "/admin/students",
  ADMIN_TEACHERS: "/admin/teachers",
  ADMIN_ATTENDANCE: "/admin/attendance",
  ADMIN_EXAMS: "/admin/exams",
  ADMIN_RESULTS: "/admin/results",
  ADMIN_FEES: "/admin/fees",
  ADMIN_LIBRARY: "/admin/library",
  ADMIN_NOTICES: "/admin/notices",
  ADMIN_SETTINGS: "/admin/settings",

  // Teacher Routes
  TEACHER_LOGIN: "/teacher/login",
  TEACHER_DASHBOARD: "/teacher/dashboard",
  TEACHER_CLASSES: "/teacher/classes",
  TEACHER_ATTENDANCE: "/teacher/attendance",
  TEACHER_EXAMS: "/teacher/exams",
  TEACHER_RESULTS: "/teacher/results",

  // Student Routes
  STUDENT_LOGIN: "/student/login",
  STUDENT_DASHBOARD: "/student/dashboard",
  STUDENT_ATTENDANCE: "/student/attendance",
  STUDENT_EXAMS: "/student/exams",
  STUDENT_RESULTS: "/student/results",
  STUDENT_ASSIGNMENTS: "/student/assignments",

  // Parent Routes
  PARENT_LOGIN: "/parent/login",
  PARENT_DASHBOARD: "/parent/dashboard",
  PARENT_CHILDREN: "/parent/children",
  PARENT_ATTENDANCE: "/parent/attendance",
  PARENT_RESULTS: "/parent/results",
  PARENT_FEES: "/parent/fees",
} as const

// Grades and Marks
export const GRADE_SYSTEM = {
  "A+": { min: 90, max: 100 },
  A: { min: 80, max: 89 },
  "B+": { min: 70, max: 79 },
  B: { min: 60, max: 69 },
  "C+": { min: 50, max: 59 },
  C: { min: 40, max: 49 },
  D: { min: 33, max: 39 },
  F: { min: 0, max: 32 },
} as const

// Language Support
export const LANGUAGES = {
  BENGALI: "bn",
  ENGLISH: "en",
} as const

// Default Settings
export const DEFAULT_SETTINGS = {
  SCHOOL_NAME: "আধুনিক স্কুল",
  PRIMARY_COLOR: "#3B82F6",
  SECONDARY_COLOR: "#10B981",
  SESSION_YEAR: "2024-2025",
  ITEMS_PER_PAGE: 10,
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_FILE_TYPES: ["jpg", "jpeg", "png", "pdf", "doc", "docx"],
} as const

// Validation Rules
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 6,
  ROLL_NUMBER_LENGTH: 8,
  EMPLOYEE_ID_LENGTH: 6,
  PHONE_NUMBER_LENGTH: 11,
} as const
