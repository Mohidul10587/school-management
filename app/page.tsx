"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { useLanguage } from "@/lib/language-context"
import {
  GraduationCap,
  Users,
  BookOpen,
  Calendar,
  Award,
  MapPin,
  Phone,
  Mail,
  Star,
  TrendingUp,
  Clock,
  Shield,
} from "lucide-react"

export default function HomePage() {
  const { t } = useLanguage()

  const teachers = [
    {
      name: "ড. মোহাম্মদ রহিম",
      nameEn: "Dr. Mohammad Rahim",
      position: "প্রধান শিক্ষক / Headmaster",
      subject: "গণিত / Mathematics",
      experience: "২৫ বছর / 25 Years",
      education: "পিএইচডি, ঢাকা বিশ্ববিদ্যালয়",
      image: "/bengali-headmaster.png",
    },
    {
      name: "ফাতেমা খাতুন",
      nameEn: "Fatema Khatun",
      position: "সহকারী প্রধান শিক্ষক / Assistant Head",
      subject: "বাংলা / Bengali",
      experience: "২০ বছর / 20 Years",
      education: "এমএ, জাহাঙ্গীরনগর বিশ্ববিদ্যালয়",
      image: "/bengali-teacher.png",
    },
    {
      name: "আব্দুল করিম",
      nameEn: "Abdul Karim",
      position: "সিনিয়র শিক্ষক / Senior Teacher",
      subject: "ইংরেজি / English",
      experience: "১৮ বছর / 18 Years",
      education: "এমএ, চট্টগ্রাম বিশ্ববিদ্যালয়",
      image: "/bengali-english-teacher.png",
    },
    {
      name: "রোকেয়া বেগম",
      nameEn: "Rokeya Begum",
      position: "বিজ্ঞান শিক্ষক / Science Teacher",
      subject: "পদার্থবিজ্ঞান / Physics",
      experience: "১৫ বছর / 15 Years",
      education: "এমএসসি, রাজশাহী বিশ্ববিদ্যালয়",
      image: "/placeholder-nkrmf.png",
    },
  ]

  const committeeMembers = [
    {
      name: "জনাব আহমেদ হোসেন",
      nameEn: "Mr. Ahmed Hossain",
      position: "সভাপতি / Chairman",
      profession: "ব্যবসায়ী / Businessman",
      image: "/bengali-businessman-chairman.png",
    },
    {
      name: "ডা. সালমা আক্তার",
      nameEn: "Dr. Salma Akter",
      position: "সহ-সভাপতি / Vice Chairman",
      profession: "চিকিৎসক / Doctor",
      image: "/bengali-female-doctor.png",
    },
    {
      name: "প্রফেসর নাসির উদ্দিন",
      nameEn: "Professor Nasir Uddin",
      position: "সদস্য / Member",
      profession: "বিশ্ববিদ্যালয় শিক্ষক / University Professor",
      image: "/bengali-university-professor.png",
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-white/20 text-white border-white/30">স্থাপিত ১৯৮৫ / Established 1985</Badge>
              <h1 className="text-5xl font-bold mb-6">{t("home.welcome")}</h1>
              <h2 className="text-3xl font-semibold mb-4 text-blue-100">Green Valley School</h2>
              <p className="text-xl mb-6 text-blue-100">{t("home.subtitle")}</p>
              <p className="text-lg mb-8 text-blue-200">{t("home.description")}</p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                  {t("home.apply_now")}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
                >
                  {t("home.learn_more")}
                </Button>
              </div>
            </div>
            <div className="relative">
              <img src="/modern-school-students.png" alt="School Building" className="rounded-lg shadow-2xl" />
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg">
                <div className="flex items-center space-x-2">
                  <Award className="h-8 w-8 text-yellow-500" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">৩৮ বছরের অভিজ্ঞতা</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">38 Years Experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">১২০০+</h3>
              <p className="text-gray-600 dark:text-gray-400">শিক্ষার্থী / Students</p>
            </div>
            <div className="text-center">
              <div className="bg-green-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">৮৫+</h3>
              <p className="text-gray-600 dark:text-gray-400">শিক্ষক / Teachers</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">৯৮%</h3>
              <p className="text-gray-600 dark:text-gray-400">পাসের হার / Pass Rate</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">৫০+</h3>
              <p className="text-gray-600 dark:text-gray-400">পুরস্কার / Awards</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img src="/modern-classroom-students.png" alt="Students in Classroom" className="rounded-lg shadow-lg" />
            </div>
            <div>
              <Badge className="mb-4">{t("nav.about")}</Badge>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">শিক্ষার উৎকর্ষতায় অগ্রগামী</h2>
              <h3 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
                Leading Excellence in Education
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                ১৯৮৫ সাল থেকে আমরা মানসম্পন্ন শিক্ষা প্রদানে প্রতিশ্রুতিবদ্ধ। আমাদের লক্ষ্য প্রতিটি শিক্ষার্থীর সর্বোচ্চ বিকাশ এবং তাদের একটি
                উজ্জ্বল ভবিষ্যতের জন্য প্রস্তুত করা।
              </p>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Since 1985, we have been committed to providing quality education. Our goal is to maximize the
                development of every student and prepare them for a bright future.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700 dark:text-gray-300">নিরাপদ পরিবেশ / Safe Environment</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-600" />
                  <span className="text-gray-700 dark:text-gray-300">অভিজ্ঞ শিক্ষকমণ্ডলী / Expert Teachers</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5 text-blue-600" />
                  <span className="text-gray-700 dark:text-gray-300">আধুনিক পাঠ্যক্রম / Modern Curriculum</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-purple-600" />
                  <span className="text-gray-700 dark:text-gray-300">সময়ানুবর্তিতা / Punctuality</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Teachers Section */}
      <section id="teachers" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">{t("teachers.title")}</Badge>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">অভিজ্ঞ ও দক্ষ শিক্ষকমণ্ডলী</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">{t("teachers.subtitle")}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teachers.map((teacher, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <img
                    src={teacher.image || "/placeholder.svg"}
                    alt={teacher.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <CardTitle className="text-lg">{teacher.name}</CardTitle>
                  <CardDescription className="text-sm">{teacher.nameEn}</CardDescription>
                  <Badge variant="secondary" className="mt-2">
                    {teacher.position}
                  </Badge>
                </CardHeader>
                <CardContent className="text-center space-y-2">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    <strong>বিষয়:</strong> {teacher.subject}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    <strong>অভিজ্ঞতা:</strong> {teacher.experience}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    <strong>শিক্ষাগত যোগ্যতা:</strong> {teacher.education}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Committee Members Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">{t("committee.title")}</Badge>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">আমাদের পরিচালনা কমিটি</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">{t("committee.subtitle")}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {committeeMembers.map((member, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-sm">{member.nameEn}</CardDescription>
                  <Badge variant="outline" className="mt-2">
                    {member.position}
                  </Badge>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-600 dark:text-gray-400">{member.profession}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portal Access Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">{t("portals.title")}</h2>
            <p className="text-xl text-blue-100">{t("portals.subtitle")}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-white/10 border-white/20">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-red-500 rounded-full w-fit">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-lg text-white">{t("portals.admin")}</CardTitle>
                <CardDescription className="text-blue-100">{t("portals.admin_desc")}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/admin/login">
                  <Button className="w-full bg-red-600 hover:bg-red-700">প্রবেশ করুন</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-white/10 border-white/20">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-green-500 rounded-full w-fit">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-lg text-white">{t("portals.teacher")}</CardTitle>
                <CardDescription className="text-blue-100">{t("portals.teacher_desc")}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/teacher/login">
                  <Button className="w-full bg-green-600 hover:bg-green-700">প্রবেশ করুন</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-white/10 border-white/20">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-blue-500 rounded-full w-fit">
                  <GraduationCap className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-lg text-white">{t("portals.student")}</CardTitle>
                <CardDescription className="text-blue-100">{t("portals.student_desc")}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/student/login">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">প্রবেশ করুন</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-white/10 border-white/20">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-purple-500 rounded-full w-fit">
                  <Calendar className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-lg text-white">{t("portals.parent")}</CardTitle>
                <CardDescription className="text-blue-100">{t("portals.parent_desc")}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/parent/login">
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">প্রবেশ করুন</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">{t("footer.contact_info")}</Badge>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">আমাদের সাথে যোগাযোগ করুন</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">Get in Touch with Us</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">যোগাযোগের তথ্য</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">ঠিকানা / Address</h4>
                    <p className="text-gray-600 dark:text-gray-400">১২৩ শিক্ষা সড়ক, ধানমন্ডি</p>
                    <p className="text-gray-600 dark:text-gray-400">ঢাকা-১২০৫, বাংলাদেশ</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">ফোন / Phone</h4>
                    <p className="text-gray-600 dark:text-gray-400">+৮৮০ ১৭১২-৩৪৫৬৭৮</p>
                    <p className="text-gray-600 dark:text-gray-400">+৮৮০ ২-৯৬৭৮৯০১</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">ইমেইল / Email</h4>
                    <p className="text-gray-600 dark:text-gray-400">info@greenvalleyschool.edu.bd</p>
                    <p className="text-gray-600 dark:text-gray-400">admission@greenvalleyschool.edu.bd</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">অফিস সময় / Office Hours</h4>
                    <p className="text-gray-600 dark:text-gray-400">রবি - বৃহস্পতি: ৮:০০ - ৪:০০</p>
                    <p className="text-gray-600 dark:text-gray-400">Sun - Thu: 8:00 AM - 4:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="/experienced-teacher-teaching.png"
                alt="School Campus"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
