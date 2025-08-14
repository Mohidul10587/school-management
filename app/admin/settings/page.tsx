"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { School, Palette, Bell, Shield, Save } from "lucide-react"

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    schoolName: "গ্রীনভ্যালি স্কুল",
    schoolNameEn: "Green Valley School",
    address: "১২৩ শিক্ষা সড়ক, ধানমন্ডি, ঢাকা-১২০৫",
    phone: "+৮৮০ ১৭১২-৩৪৫৬৭৮",
    email: "info@greenvalleyschool.edu.bd",
    website: "www.greenvalleyschool.edu.bd",
    established: "১৯৮৫",
    eiin: "১০৮৭৬৫",
    description: "শিক্ষার মাধ্যমে আলোকিত ভবিষ্যৎ গড়ি। আমাদের লক্ষ্য প্রতিটি শিক্ষার্থীর সর্বোচ্চ বিকাশ।",
    descriptionEn: "Building bright futures through education. Our goal is the maximum development of every student.",
    defaultLanguage: "bn",
    enableDarkMode: true,
    enableNotifications: true,
    enableSMS: true,
    enableEmail: true,
    maintenanceMode: false,
    allowRegistration: true,
  })

  const handleSave = () => {
    // Save settings logic here
    alert("সেটিংস সংরক্ষিত হয়েছে! / Settings saved!")
  }

  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">সাইট সেটিংস</h1>
            <p className="text-gray-600 dark:text-gray-400">Site Settings</p>
          </div>
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
            <Save className="h-4 w-4 mr-2" />
            সংরক্ষণ করুন / Save
          </Button>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">সাধারণ / General</TabsTrigger>
            <TabsTrigger value="appearance">চেহারা / Appearance</TabsTrigger>
            <TabsTrigger value="notifications">বিজ্ঞপ্তি / Notifications</TabsTrigger>
            <TabsTrigger value="security">নিরাপত্তা / Security</TabsTrigger>
          </TabsList>

          <TabsContent value="general">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <School className="h-5 w-5" />
                    <span>স্কুলের তথ্য / School Information</span>
                  </CardTitle>
                  <CardDescription>স্কুলের মূল তথ্য সম্পাদনা করুন / Edit basic school information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="schoolName">স্কুলের নাম (বাংলা)</Label>
                      <Input
                        id="schoolName"
                        value={settings.schoolName}
                        onChange={(e) => setSettings({ ...settings, schoolName: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="schoolNameEn">School Name (English)</Label>
                      <Input
                        id="schoolNameEn"
                        value={settings.schoolNameEn}
                        onChange={(e) => setSettings({ ...settings, schoolNameEn: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="address">ঠিকানা / Address</Label>
                    <Textarea
                      id="address"
                      value={settings.address}
                      onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                    />
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="phone">ফোন / Phone</Label>
                      <Input
                        id="phone"
                        value={settings.phone}
                        onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">ইমেইল / Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={settings.email}
                        onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="website">ওয়েবসাইট / Website</Label>
                      <Input
                        id="website"
                        value={settings.website}
                        onChange={(e) => setSettings({ ...settings, website: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="established">স্থাপিত / Established</Label>
                      <Input
                        id="established"
                        value={settings.established}
                        onChange={(e) => setSettings({ ...settings, established: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="eiin">EIIN নম্বর</Label>
                      <Input
                        id="eiin"
                        value={settings.eiin}
                        onChange={(e) => setSettings({ ...settings, eiin: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="description">বিবরণ (বাংলা) / Description (Bengali)</Label>
                    <Textarea
                      id="description"
                      value={settings.description}
                      onChange={(e) => setSettings({ ...settings, description: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="descriptionEn">Description (English)</Label>
                    <Textarea
                      id="descriptionEn"
                      value={settings.descriptionEn}
                      onChange={(e) => setSettings({ ...settings, descriptionEn: e.target.value })}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="appearance">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Palette className="h-5 w-5" />
                    <span>চেহারা সেটিংস / Appearance Settings</span>
                  </CardTitle>
                  <CardDescription>সাইটের চেহারা কাস্টমাইজ করুন / Customize site appearance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="defaultLanguage">ডিফল্ট ভাষা / Default Language</Label>
                      <p className="text-sm text-gray-600 dark:text-gray-400">সাইটের প্রাথমিক ভাষা নির্বাচন করুন</p>
                    </div>
                    <select
                      className="border rounded px-3 py-2"
                      value={settings.defaultLanguage}
                      onChange={(e) => setSettings({ ...settings, defaultLanguage: e.target.value })}
                    >
                      <option value="bn">বাংলা / Bengali</option>
                      <option value="en">English / ইংরেজি</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="enableDarkMode">ডার্ক মোড / Dark Mode</Label>
                      <p className="text-sm text-gray-600 dark:text-gray-400">ডার্ক মোড সক্রিয় করুন / Enable dark mode</p>
                    </div>
                    <Switch
                      id="enableDarkMode"
                      checked={settings.enableDarkMode}
                      onCheckedChange={(checked) => setSettings({ ...settings, enableDarkMode: checked })}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="notifications">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bell className="h-5 w-5" />
                    <span>বিজ্ঞপ্তি সেটিংস / Notification Settings</span>
                  </CardTitle>
                  <CardDescription>বিজ্ঞপ্তি পদ্ধতি কনফিগার করুন / Configure notification methods</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="enableNotifications">সিস্টেম বিজ্ঞপ্তি / System Notifications</Label>
                      <p className="text-sm text-gray-600 dark:text-gray-400">সিস্টেম বিজ্ঞপ্তি সক্রিয় করুন</p>
                    </div>
                    <Switch
                      id="enableNotifications"
                      checked={settings.enableNotifications}
                      onCheckedChange={(checked) => setSettings({ ...settings, enableNotifications: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="enableSMS">SMS বিজ্ঞপ্তি / SMS Notifications</Label>
                      <p className="text-sm text-gray-600 dark:text-gray-400">SMS এর মাধ্যমে বিজ্ঞপ্তি পাঠান</p>
                    </div>
                    <Switch
                      id="enableSMS"
                      checked={settings.enableSMS}
                      onCheckedChange={(checked) => setSettings({ ...settings, enableSMS: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="enableEmail">ইমেইল বিজ্ঞপ্তি / Email Notifications</Label>
                      <p className="text-sm text-gray-600 dark:text-gray-400">ইমেইলের মাধ্যমে বিজ্ঞপ্তি পাঠান</p>
                    </div>
                    <Switch
                      id="enableEmail"
                      checked={settings.enableEmail}
                      onCheckedChange={(checked) => setSettings({ ...settings, enableEmail: checked })}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="security">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="h-5 w-5" />
                    <span>নিরাপত্তা সেটিংস / Security Settings</span>
                  </CardTitle>
                  <CardDescription>সিস্টেমের নিরাপত্তা কনফিগার করুন / Configure system security</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="maintenanceMode">রক্ষণাবেক্ষণ মোড / Maintenance Mode</Label>
                      <p className="text-sm text-gray-600 dark:text-gray-400">সাইট রক্ষণাবেক্ষণের জন্য বন্ধ করুন</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {settings.maintenanceMode && <Badge variant="destructive">সক্রিয় / Active</Badge>}
                      <Switch
                        id="maintenanceMode"
                        checked={settings.maintenanceMode}
                        onCheckedChange={(checked) => setSettings({ ...settings, maintenanceMode: checked })}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="allowRegistration">নতুন নিবন্ধন / Allow Registration</Label>
                      <p className="text-sm text-gray-600 dark:text-gray-400">নতুন ব্যবহারকারী নিবন্ধনের অনুমতি দিন</p>
                    </div>
                    <Switch
                      id="allowRegistration"
                      checked={settings.allowRegistration}
                      onCheckedChange={(checked) => setSettings({ ...settings, allowRegistration: checked })}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
