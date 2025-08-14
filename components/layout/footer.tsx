import Link from "next/link"
import { GraduationCap, Phone, Mail, MapPin, Facebook, Twitter, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* School Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="p-2 bg-blue-600 rounded-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg">গ্রীনভ্যালি স্কুল</h3>
                <p className="text-sm text-gray-400">Green Valley School</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              শিক্ষার মাধ্যমে আলোকিত ভবিষ্যৎ গড়ি। আমাদের লক্ষ্য প্রতিটি শিক্ষার্থীর সর্বোচ্চ বিকাশ।
            </p>
            <p className="text-gray-400 text-sm">
              Building bright futures through education. Our goal is the maximum development of every student.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">দ্রুত লিংক / Quick Links</h4>
            <div className="space-y-2">
              <Link href="/admin/login" className="block text-gray-400 hover:text-white text-sm">
                প্রশাসন / Admin
              </Link>
              <Link href="/teacher/login" className="block text-gray-400 hover:text-white text-sm">
                শিক্ষক / Teacher
              </Link>
              <Link href="/student/login" className="block text-gray-400 hover:text-white text-sm">
                ছাত্র / Student
              </Link>
              <Link href="/parent/login" className="block text-gray-400 hover:text-white text-sm">
                অভিভাবক / Parent
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">যোগাযোগ / Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-blue-400" />
                <span className="text-gray-400 text-sm">১২৩ শিক্ষা সড়ক, ঢাকা-১২০০</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-blue-400" />
                <span className="text-gray-400 text-sm">+৮৮০ ১৭১২-৩৪৫৬৭৮</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-gray-400 text-sm">info@greenvalleyschool.edu.bd</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-semibold text-lg mb-4">সামাজিক মাধ্যম / Social Media</h4>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-blue-400 rounded-lg hover:bg-blue-500 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-red-600 rounded-lg hover:bg-red-700 transition-colors">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-4">
              <p className="text-gray-400 text-sm">স্থাপিত: ১৯৮৫ / Established: 1985</p>
              <p className="text-gray-400 text-sm">EIIN: ১০৮৭৬৫</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © ২০২৪ গ্রীনভ্যালি স্কুল। সকল অধিকার সংরক্ষিত। / © 2024 Green Valley School. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
