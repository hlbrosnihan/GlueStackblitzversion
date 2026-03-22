import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Download, Share2, Trash2, FileText, Calendar, HardDrive, Users, Tag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { mockDocuments } from '@/data/mockDocuments'

export default function DocumentViewer() {
  const { id } = useParams()
  const navigate = useNavigate()
  const doc = mockDocuments.find(d => d.id === id) || mockDocuments[0]
  const [sharing, setSharing] = useState(false)

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="gap-2">
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
        <div className="flex-1" />
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="w-4 h-4" /> Download
        </Button>
        <Button size="sm" className="gap-2 bg-blue-600 hover:bg-blue-700" onClick={() => setSharing(true)}>
          <Share2 className="w-4 h-4" /> Share
        </Button>
        <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700 hover:bg-red-50">
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Preview */}
        <div className="lg:col-span-2">
          <Card className="border-0 shadow-sm overflow-hidden">
            <div className="bg-gray-100 flex items-center justify-center" style={{ minHeight: 480 }}>
              <div className="text-center space-y-4 p-8">
                <div className="w-24 h-24 bg-red-100 rounded-2xl flex items-center justify-center mx-auto">
                  <FileText className="w-12 h-12 text-red-500" />
                </div>
                <div>
                  <p className="text-lg font-semibold text-gray-800">{doc.name}</p>
                  <p className="text-sm text-gray-500">{doc.size}</p>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="w-4 h-4" /> Open Document
                </Button>
                <p className="text-xs text-gray-400">PDF preview not available in this demo</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Metadata */}
        <div className="space-y-4">
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold text-gray-700">Document Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { icon: Calendar, label: 'Uploaded', value: doc.uploadedAt },
                { icon: HardDrive, label: 'File Size', value: doc.size },
                { icon: Tag, label: 'Category', value: doc.category },
                { icon: FileText, label: 'Type', value: doc.type.toUpperCase() },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-gray-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">{label}</p>
                    <p className="text-sm font-medium text-gray-800">{value}</p>
                  </div>
                </div>
              ))}

              <div className="pt-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-gray-500">Status</span>
                </div>
                <Badge variant={doc.status === 'active' ? 'default' : doc.status === 'pending' ? 'secondary' : 'outline'} className="capitalize">
                  {doc.status}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold text-gray-700">Shared With</CardTitle>
            </CardHeader>
            <CardContent>
              {doc.sharedWith.length === 0 ? (
                <p className="text-sm text-gray-400 italic">Not shared with anyone</p>
              ) : (
                <div className="space-y-2">
                  {doc.sharedWith.map(person => (
                    <div key={person} className="flex items-center gap-2">
                      <div className="w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users className="w-3.5 h-3.5 text-blue-600" />
                      </div>
                      <span className="text-sm text-gray-700">{person}</span>
                    </div>
                  ))}
                </div>
              )}
              <Button variant="outline" size="sm" className="w-full mt-3 gap-2 text-blue-600 border-blue-200 hover:bg-blue-50">
                <Share2 className="w-3.5 h-3.5" /> Share with someone
              </Button>
            </CardContent>
          </Card>

          {doc.description && (
            <Card className="border-0 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold text-gray-700">Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">{doc.description}</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
