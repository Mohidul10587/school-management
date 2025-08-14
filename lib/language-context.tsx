"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "bn"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.about": "About",
    "nav.academics": "Academics",
    "nav.admissions": "Admissions",
    "nav.contact": "Contact",
    "nav.login": "Login",

    // Homepage
    "home.welcome": "Welcome to Modern School",
    "home.subtitle": "Excellence in Education Since 1995",
    "home.description":
      "We are committed to providing quality education and nurturing young minds to become future leaders. Our comprehensive curriculum and experienced faculty ensure holistic development of every student.",
    "home.learn_more": "Learn More",
    "home.apply_now": "Apply Now",

    // Features
    "features.title": "Why Choose Our School?",
    "features.quality_education": "Quality Education",
    "features.quality_education_desc": "Comprehensive curriculum with modern teaching methods",
    "features.experienced_faculty": "Experienced Faculty",
    "features.experienced_faculty_desc": "Dedicated teachers with years of experience",
    "features.modern_facilities": "Modern Facilities",
    "features.modern_facilities_desc": "State-of-the-art classrooms and laboratories",
    "features.extracurricular": "Extracurricular Activities",
    "features.extracurricular_desc": "Sports, arts, and cultural programs for holistic development",

    // Teachers
    "teachers.title": "Our Dedicated Faculty",
    "teachers.subtitle": "Meet our experienced and qualified teachers",

    // Committee
    "committee.title": "Management Committee",
    "committee.subtitle": "Leadership that guides our institution",

    // Login portals
    "portals.title": "Access Your Portal",
    "portals.subtitle": "Choose your role to access the system",
    "portals.admin": "Admin Portal",
    "portals.admin_desc": "Complete system management and oversight",
    "portals.teacher": "Teacher Portal",
    "portals.teacher_desc": "Manage classes, attendance, and student progress",
    "portals.student": "Student Portal",
    "portals.student_desc": "Access assignments, grades, and school resources",
    "portals.parent": "Parent Portal",
    "portals.parent_desc": "Monitor your child's academic progress",

    // Footer
    "footer.about_school": "About School",
    "footer.about_desc":
      "Modern School has been a beacon of educational excellence for over 25 years, nurturing thousands of students.",
    "footer.quick_links": "Quick Links",
    "footer.contact_info": "Contact Information",
    "footer.rights": "All rights reserved.",
  },
  bn: {
    // Navigation
    "nav.home": "হোম",
    "nav.about": "আমাদের সম্পর্কে",
    "nav.academics": "একাডেমিক",
    "nav.admissions": "ভর্তি",
    "nav.contact": "যোগাযোগ",
    "nav.login": "লগইন",

    // Homepage
    "home.welcome": "আধুনিক স্কুলে স্বাগতম",
    "home.subtitle": "১৯৯৫ সাল থেকে শিক্ষায় উৎকর্ষতা",
    "home.description":
      "আমরা মানসম্পন্ন শিক্ষা প্রদান এবং তরুণ মনকে ভবিষ্যতের নেতা হিসেবে গড়ে তুলতে প্রতিশ্রুতিবদ্ধ। আমাদের ব্যাপক পাঠ্যক্রম এবং অভিজ্ঞ শিক্ষকমণ্ডলী প্রতিটি শিক্ষার্থীর সামগ্রিক উন্নয়ন নিশ্চিত করে।",
    "home.learn_more": "আরও জানুন",
    "home.apply_now": "এখনই আবেদন করুন",

    // Features
    "features.title": "কেন আমাদের স্কুল বেছে নেবেন?",
    "features.quality_education": "মানসম্পন্ন শিক্ষা",
    "features.quality_education_desc": "আধুনিক শিক্ষা পদ্ধতির সাথে ব্যাপক পাঠ্যক্রম",
    "features.experienced_faculty": "অভিজ্ঞ শিক্ষকমণ্ডলী",
    "features.experienced_faculty_desc": "বছরের পর বছর অভিজ্ঞতাসম্পন্ন নিবেদিতপ্রাণ শিক্ষক",
    "features.modern_facilities": "আধুনিক সুবিধা",
    "features.modern_facilities_desc": "অত্যাধুনিক শ্রেণীকক্ষ এবং গবেষণাগার",
    "features.extracurricular": "সহশিক্ষা কার্যক্রম",
    "features.extracurricular_desc": "সামগ্রিক উন্নয়নের জন্য খেলাধুলা, শিল্পকলা এবং সাংস্কৃতিক অনুষ্ঠান",

    // Teachers
    "teachers.title": "আমাদের নিবেদিতপ্রাণ শিক্ষকমণ্ডলী",
    "teachers.subtitle": "আমাদের অভিজ্ঞ এবং যোগ্য শিক্ষকদের সাথে পরিচিত হন",

    // Committee
    "committee.title": "ব্যবস্থাপনা কমিটি",
    "committee.subtitle": "যে নেতৃত্ব আমাদের প্রতিষ্ঠানকে পরিচালনা করে",

    // Login portals
    "portals.title": "আপনার পোর্টাল অ্যাক্সেস করুন",
    "portals.subtitle": "সিস্টেম অ্যাক্সেস করতে আপনার ভূমিকা নির্বাচন করুন",
    "portals.admin": "অ্যাডমিন পোর্টাল",
    "portals.admin_desc": "সম্পূর্ণ সিস্টেম ব্যবস্থাপনা এবং তত্ত্বাবধান",
    "portals.teacher": "শিক্ষক পোর্টাল",
    "portals.teacher_desc": "ক্লাস, উপস্থিতি এবং শিক্ষার্থীদের অগ্রগতি পরিচালনা করুন",
    "portals.student": "শিক্ষার্থী পোর্টাল",
    "portals.student_desc": "অ্যাসাইনমেন্ট, গ্রেড এবং স্কুল রিসোর্স অ্যাক্সেস করুন",
    "portals.parent": "অভিভাবক পোর্টাল",
    "portals.parent_desc": "আপনার সন্তানের একাডেমিক অগ্রগতি পর্যবেক্ষণ করুন",

    // Footer
    "footer.about_school": "স্কুল সম্পর্কে",
    "footer.about_desc":
      "আধুনিক স্কুল ২৫ বছরেরও বেশি সময় ধরে শিক্ষার উৎকর্ষতার আলোকবর্তিকা হিসেবে হাজার হাজার শিক্ষার্থীকে লালন-পালন করেছে।",
    "footer.quick_links": "দ্রুত লিংক",
    "footer.contact_info": "যোগাযোগের তথ্য",
    "footer.rights": "সকল অধিকার সংরক্ষিত।",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("bn")

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language
    if (savedLanguage && (savedLanguage === "en" || savedLanguage === "bn")) {
      setLanguage(savedLanguage)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)[typeof language]] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
