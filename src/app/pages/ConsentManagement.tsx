import React, { useState } from 'react'
import { Shield, Eye, Trash2, Clock, CheckCircle, AlertCircle, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'

interface ConsentRecord {
  id: string
  recipient: string
  role: string
  documents: string[]
  grantedAt: string
  expiresAt?: string
  active: boolean
  permissions: { view: boolean; download: boolean }
}

const initialConsents: ConsentRecord[] = [
  { id: '1', recipient: 'Dr. Smith', role: 'General Practitioner', documents: ['Birth Certificate.pdf', 'Medical History.pdf'], grantedAt: '2024-01-20', expiresAt: '2025-01-20', active: true, permissions: { view: true, download: false } },
  { id: '2', recipient: 'Social Worker', role: 'Support Worker', documents: ['Birth Certificate.pdf', 'Housing Application.pdf'], grantedAt: '2024-02-01', active: true, permissions: { view: true, download: true } },
  { id: '3', recipient: 'Housing Authority', role: 'Government Body', documents: ['Housing Application.pdf'], grantedAt: '2024-02-10', expiresAt: '2024-08-10', active: false, permissions: { view: true, download: false } },
  { id: '4', recipient: 'Dr. Johnson', role: 'Specialist', documents: ['Medical History.pdf', 'Vaccination Record.pdf'], grantedAt: '2024-02-15', active: true, permissions: { view: true, download: false } },
]

export default function ConsentManagement() {
  const [consents, setConsents] = useState<ConsentRecord[]>(initialConsents)

  const toggleActive = (id: string) => setConsents(prev => prev.map(c => c.id === id ? { ...c, active: !c.active } : c))
  const revokeConsent = (id: string) => setConsents(prev => prev.filter(c => c.id !== id))

  const activeCount = consents.filter(c => c.active).length

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Consent Management</h1>
        <p className="text-sm text-gray-500">Control who has access to your documents and for how long</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Active Consents', value: activeCount, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Total Recipients', value: consents.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Expiring Soon', value: '1', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Revoked', value: consents.filter(c => !c.active).length, icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label} className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center`}>
                  <Icon className={`w-4 h-4 ${color}`} />
                </div>
                <div>
                  <p className="text-xl font-bold text-gray-900">{value}</p>
                  <p className="text-xs text-gray-500">{label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Consent records */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold text-gray-700">Access Permissions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {consents.map(consent => (
            <div
              key={consent.id}
              className={`p-4 rounded-xl border transition-all ${consent.active ? 'border-gray-200 bg-white' : 'border-gray-100 bg-gray-50 opacity-70'}`}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center shrink-0 text-sm font-bold text-indigo-700">
                  {consent.recipient[0]}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-gray-900">{consent.recipient}</span>
                    <Badge variant="outline" className="text-xs">{consent.role}</Badge>
                    <Badge variant={consent.active ? 'default' : 'secondary'} className="text-xs">
                      {consent.active ? 'Active' : 'Revoked'}
                    </Badge>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {consent.documents.map(doc => (
                      <span key={doc} className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                        <Eye className="w-3 h-3" /> {doc}
                      </span>
                    ))}
                  </div>

                  <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                    <span>Granted: {consent.grantedAt}</span>
                    {consent.expiresAt && <span className={`font-medium ${new Date(consent.expiresAt) < new Date() ? 'text-red-500' : 'text-amber-600'}`}>Expires: {consent.expiresAt}</span>}
                    <span className="flex items-center gap-1">
                      Can view: {consent.permissions.view ? '✓' : '✗'} ·
                      Can download: {consent.permissions.download ? '✓' : '✗'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">{consent.active ? 'On' : 'Off'}</span>
                    <Switch checked={consent.active} onCheckedChange={() => toggleActive(consent.id)} />
                  </div>
                  <button
                    onClick={() => revokeConsent(consent.id)}
                    className="text-gray-300 hover:text-red-400 transition-colors p-1"
                    title="Revoke and remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {consents.length === 0 && (
            <div className="text-center py-10">
              <Shield className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <p className="text-gray-500 text-sm">No active consent records</p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex gap-3">
        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-amber-800">Your data, your control</p>
          <p className="text-xs text-amber-700 mt-0.5">You can revoke access at any time. Recipients will be notified and immediately lose access to your documents.</p>
        </div>
      </div>
    </div>
  )
}
