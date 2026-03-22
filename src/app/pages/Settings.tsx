import React, { useState } from 'react'
import { User, Bell, Shield, Globe, Palette, ChevronRight, Camera, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

export default function Settings() {
  const [name, setName] = useState('Jane Doe')
  const [email, setEmail] = useState('jane.doe@example.com')
  const [phone, setPhone] = useState('+44 7700 900123')
  const [language, setLanguage] = useState('en')
  const [saved, setSaved] = useState(false)

  const [notifications, setNotifications] = useState({
    email: true, push: true, sharing: true, expiry: true, updates: false,
  })

  const [privacy, setPrivacy] = useState({
    twoFactor: false, loginAlerts: true, activityLog: true,
  })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500">Manage your account and preferences</p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList className="mb-6">
          <TabsTrigger value="profile" className="gap-2"><User className="w-3.5 h-3.5" /> Profile</TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2"><Bell className="w-3.5 h-3.5" /> Notifications</TabsTrigger>
          <TabsTrigger value="security" className="gap-2"><Shield className="w-3.5 h-3.5" /> Security</TabsTrigger>
          <TabsTrigger value="preferences" className="gap-2"><Palette className="w-3.5 h-3.5" /> Preferences</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-4">
          <Card className="border-0 shadow-sm">
            <CardHeader><CardTitle className="text-sm font-semibold">Profile Information</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {/* Avatar */}
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Avatar className="h-16 w-16">
                    <AvatarFallback className="bg-blue-100 text-blue-700 text-xl font-bold">JD</AvatarFallback>
                  </Avatar>
                  <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center shadow">
                    <Camera className="w-3 h-3 text-white" />
                  </button>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{name}</p>
                  <p className="text-xs text-gray-500">Click the camera to update your photo</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input value={name} onChange={e => setName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input type="email" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input value={phone} onChange={e => setPhone(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Date of Birth</Label>
                  <Input type="date" defaultValue="1990-06-15" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Address</Label>
                <Input placeholder="Street address" />
              </div>

              <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 gap-2">
                <Save className="w-4 h-4" />
                {saved ? 'Saved!' : 'Save Changes'}
              </Button>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm border-red-100">
            <CardHeader><CardTitle className="text-sm font-semibold text-red-700">Danger Zone</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-gray-600">Permanently delete your account and all documents. This cannot be undone.</p>
              <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">Delete Account</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card className="border-0 shadow-sm">
            <CardHeader><CardTitle className="text-sm font-semibold">Notification Preferences</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {Object.entries({
                email: 'Email notifications',
                push: 'Push notifications',
                sharing: 'When someone views your shared documents',
                expiry: 'When a consent is about to expire',
                updates: 'Product updates and tips',
              }).map(([key, label]) => (
                <div key={key} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{label}</span>
                  <Switch
                    checked={notifications[key as keyof typeof notifications]}
                    onCheckedChange={v => setNotifications(p => ({ ...p, [key]: v }))}
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card className="border-0 shadow-sm">
            <CardHeader><CardTitle className="text-sm font-semibold">Security Settings</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {Object.entries({
                twoFactor: 'Two-factor authentication',
                loginAlerts: 'Email alerts on new sign-ins',
                activityLog: 'Keep activity log',
              }).map(([key, label]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-700">{label}</p>
                    {key === 'twoFactor' && <p className="text-xs text-gray-400">Adds extra security to your account</p>}
                  </div>
                  <Switch
                    checked={privacy[key as keyof typeof privacy]}
                    onCheckedChange={v => setPrivacy(p => ({ ...p, [key]: v }))}
                  />
                </div>
              ))}
              <div className="pt-2 border-t border-gray-100">
                <Button variant="outline" size="sm">Change Password</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preferences" className="space-y-4">
          <Card className="border-0 shadow-sm">
            <CardHeader><CardTitle className="text-sm font-semibold">App Preferences</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Language</Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="ar">العربية</SelectItem>
                    <SelectItem value="so">Soomaali</SelectItem>
                    <SelectItem value="ti">ትግርኛ</SelectItem>
                    <SelectItem value="fa">فارسی</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Date Format</Label>
                <Select defaultValue="dmy">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
                    <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                    <SelectItem value="ymd">YYYY-MM-DD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
