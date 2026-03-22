import React, { useState } from 'react'
import { Share2, UserPlus, X, CheckCircle, FileText, Mail, Link2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockDocuments } from '@/data/mockDocuments'
import { Checkbox } from '@/components/ui/checkbox'

const contacts = [
  { id: '1', name: 'Dr. Smith', role: 'General Practitioner', email: 'dr.smith@clinic.nhs.uk' },
  { id: '2', name: 'Dr. Johnson', role: 'Specialist', email: 'dr.johnson@hospital.nhs.uk' },
  { id: '3', name: 'Social Worker', role: 'Support Worker', email: 'support@council.gov.uk' },
  { id: '4', name: 'Housing Authority', role: 'Government', email: 'housing@council.gov.uk' },
  { id: '5', name: 'Benefits Office', role: 'Government', email: 'benefits@dwp.gov.uk' },
]

export default function ShareDocuments() {
  const [selectedDocs, setSelectedDocs] = useState<string[]>([])
  const [selectedContacts, setSelectedContacts] = useState<string[]>([])
  const [newEmail, setNewEmail] = useState('')
  const [note, setNote] = useState('')
  const [sent, setSent] = useState(false)

  const toggleDoc = (id: string) => setSelectedDocs(prev => prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id])
  const toggleContact = (id: string) => setSelectedContacts(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id])

  const handleShare = () => {
    if (selectedDocs.length && selectedContacts.length) {
      setSent(true)
      setTimeout(() => setSent(false), 3000)
      setSelectedDocs([])
      setSelectedContacts([])
      setNote('')
    }
  }

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Share Documents</h1>
        <p className="text-sm text-gray-500">Securely share your documents with healthcare providers and support workers</p>
      </div>

      {sent && (
        <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
          <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
          <p className="text-sm text-green-800 font-medium">Documents shared successfully! Recipients will receive an email notification.</p>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Select documents */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <FileText className="w-4 h-4" /> Select Documents
              {selectedDocs.length > 0 && <Badge className="ml-auto">{selectedDocs.length} selected</Badge>}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 max-h-72 overflow-y-auto">
            {mockDocuments.map(doc => (
              <label key={doc.id} className={`flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-colors ${selectedDocs.includes(doc.id) ? 'bg-blue-50' : 'hover:bg-gray-50'}`}>
                <Checkbox
                  checked={selectedDocs.includes(doc.id)}
                  onCheckedChange={() => toggleDoc(doc.id)}
                />
                <div className="w-7 h-7 bg-red-100 rounded flex items-center justify-center shrink-0">
                  <FileText className="w-3.5 h-3.5 text-red-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{doc.name}</p>
                  <p className="text-xs text-gray-500">{doc.category} · {doc.size}</p>
                </div>
              </label>
            ))}
          </CardContent>
        </Card>

        {/* Select recipients */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <UserPlus className="w-4 h-4" /> Recipients
              {selectedContacts.length > 0 && <Badge className="ml-auto">{selectedContacts.length} selected</Badge>}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              {contacts.map(contact => (
                <label key={contact.id} className={`flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-colors ${selectedContacts.includes(contact.id) ? 'bg-blue-50' : 'hover:bg-gray-50'}`}>
                  <Checkbox
                    checked={selectedContacts.includes(contact.id)}
                    onCheckedChange={() => toggleContact(contact.id)}
                  />
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center shrink-0 text-sm font-semibold text-indigo-700">
                    {contact.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800">{contact.name}</p>
                    <p className="text-xs text-gray-500">{contact.role}</p>
                  </div>
                </label>
              ))}
            </div>

            <div className="pt-2 border-t border-gray-100">
              <Label className="text-xs text-gray-500 mb-1.5 block">Add new recipient by email</Label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                  <Input
                    type="email"
                    placeholder="email@example.com"
                    value={newEmail}
                    onChange={e => setNewEmail(e.target.value)}
                    className="pl-8 h-8 text-sm"
                  />
                </div>
                <Button size="sm" variant="outline" className="h-8 shrink-0">Add</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Note + Share options */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-4 space-y-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium">Add a note (optional)</Label>
            <textarea
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Add context for the recipient…"
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <Button
              className="flex-1 bg-blue-600 hover:bg-blue-700 gap-2"
              onClick={handleShare}
              disabled={!selectedDocs.length || !selectedContacts.length}
            >
              <Share2 className="w-4 h-4" />
              Share {selectedDocs.length} document{selectedDocs.length !== 1 ? 's' : ''} with {selectedContacts.length} recipient{selectedContacts.length !== 1 ? 's' : ''}
            </Button>
            <Button variant="outline" className="gap-2 sm:w-auto">
              <Link2 className="w-4 h-4" /> Create share link
            </Button>
          </div>

          <p className="text-xs text-gray-400 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
            Documents are shared securely. Recipients can only view, not download, unless you grant permission.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
