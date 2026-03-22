import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileText, Upload, Share2, FolderOpen, TrendingUp, Clock, Users, Shield } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { mockDocuments } from '@/data/mockDocuments'
import { mockFolders } from '@/data/mockFolders'
import UploadDocumentDialog from '@/components/UploadDocumentDialog'

const stats = [
  { label: 'Total Documents', value: '8', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Collections', value: '5', icon: FolderOpen, color: 'text-purple-600', bg: 'bg-purple-50' },
  { label: 'Shared With', value: '6', icon: Users, color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'Pending', value: '1', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const [uploadOpen, setUploadOpen] = useState(false)
  const recent = mockDocuments.slice(0, 4)

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold">Good morning, Jane 👋</h1>
            <p className="text-blue-100 mt-1 text-sm">You have 1 pending document that needs attention.</p>
          </div>
          <Button
            onClick={() => setUploadOpen(true)}
            className="bg-white text-blue-600 hover:bg-blue-50 shrink-0"
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload Doc
          </Button>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <Shield className="w-4 h-4 text-blue-200" />
          <span className="text-sm text-blue-100">Your documents are encrypted and secure</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label} className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{value}</p>
                  <p className="text-xs text-gray-500">{label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent documents */}
        <div className="lg:col-span-2">
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold">Recent Documents</CardTitle>
                <Button variant="ghost" size="sm" className="text-blue-600" onClick={() => navigate('/dashboard/documents')}>
                  View all
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {recent.map(doc => (
                <div
                  key={doc.id}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => navigate(`/dashboard/documents/${doc.id}`)}
                >
                  <div className="w-9 h-9 bg-red-100 rounded-lg flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-red-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{doc.name}</p>
                    <p className="text-xs text-gray-500">{doc.size} · {doc.uploadedAt}</p>
                  </div>
                  <Badge variant={doc.status === 'pending' ? 'secondary' : 'outline'} className="shrink-0 text-xs">
                    {doc.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Collections */}
        <div>
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold">Collections</CardTitle>
                <Button variant="ghost" size="sm" className="text-blue-600">New</Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {mockFolders.map(folder => (
                <div key={folder.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: folder.color + '20' }}>
                    <FolderOpen className="w-4 h-4" style={{ color: folder.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{folder.name}</p>
                    <p className="text-xs text-gray-500">{folder.documentCount} docs</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Upload Document', icon: Upload, color: 'bg-blue-600', action: () => setUploadOpen(true) },
          { label: 'Share Documents', icon: Share2, color: 'bg-purple-600', action: () => navigate('/dashboard/share') },
          { label: 'View All Docs', icon: FileText, color: 'bg-green-600', action: () => navigate('/dashboard/documents') },
          { label: 'My Story', icon: TrendingUp, color: 'bg-amber-600', action: () => navigate('/dashboard/my-story') },
        ].map(({ label, icon: Icon, color, action }) => (
          <button
            key={label}
            onClick={action}
            className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
          >
            <div className={`w-10 h-10 ${color} rounded-lg flex items-center justify-center`}>
              <Icon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs font-medium text-gray-700 text-center">{label}</span>
          </button>
        ))}
      </div>

      <UploadDocumentDialog open={uploadOpen} onOpenChange={setUploadOpen} />
    </div>
  )
}
