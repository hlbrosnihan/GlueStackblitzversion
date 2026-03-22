import React, { useState } from 'react'
import { BookOpen, Plus, Edit3, Save, Trash2, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface StoryEntry {
  id: string
  date: string
  title: string
  content: string
  tags: string[]
  mood?: 'positive' | 'neutral' | 'difficult'
}

const initialEntries: StoryEntry[] = [
  {
    id: '1',
    date: '2024-03-01',
    title: 'Arrived in the UK',
    content: 'After a long journey, I finally arrived in the United Kingdom. The process was challenging but I am grateful for the support I received from the refugee centre. I was given temporary accommodation and started the process of registering with local services.',
    tags: ['Arrival', 'Housing'],
    mood: 'positive',
  },
  {
    id: '2',
    date: '2024-02-15',
    title: 'Medical Assessment',
    content: 'Had my first NHS medical assessment today. Dr. Johnson was very kind and thorough. She helped me understand what support is available and referred me to a specialist. I received a new prescription and feel more confident about my health going forward.',
    tags: ['Medical', 'NHS'],
    mood: 'neutral',
  },
  {
    id: '3',
    date: '2024-01-28',
    title: 'Document Collection',
    content: 'Spent the day gathering important documents. The GLUE app has been incredibly helpful in keeping everything organised. I now have my birth certificate, medical records, and identity documents all in one place and easy to share when needed.',
    tags: ['Documents', 'Organisation'],
    mood: 'positive',
  },
]

const moodColors = {
  positive: 'bg-green-100 text-green-700',
  neutral: 'bg-blue-100 text-blue-700',
  difficult: 'bg-amber-100 text-amber-700',
}

const moodLabels = { positive: '😊 Positive', neutral: '😐 Neutral', difficult: '😔 Difficult' }

export default function MyStory() {
  const [entries, setEntries] = useState<StoryEntry[]>(initialEntries)
  const [editing, setEditing] = useState<string | null>(null)
  const [adding, setAdding] = useState(false)
  const [newEntry, setNewEntry] = useState({ title: '', content: '', tags: '', mood: 'neutral' as const })

  const handleAdd = () => {
    if (newEntry.title && newEntry.content) {
      setEntries(prev => [{
        id: String(Date.now()),
        date: new Date().toISOString().split('T')[0],
        title: newEntry.title,
        content: newEntry.content,
        tags: newEntry.tags.split(',').map(t => t.trim()).filter(Boolean),
        mood: newEntry.mood,
      }, ...prev])
      setNewEntry({ title: '', content: '', tags: '', mood: 'neutral' })
      setAdding(false)
    }
  }

  const handleDelete = (id: string) => setEntries(prev => prev.filter(e => e.id !== id))

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">My Story</h1>
          <p className="text-sm text-gray-500">Document your journey and important life events</p>
        </div>
        <Button className="gap-2 bg-blue-600 hover:bg-blue-700" onClick={() => setAdding(true)}>
          <Plus className="w-4 h-4" /> Add Entry
        </Button>
      </div>

      {/* New entry form */}
      {adding && (
        <Card className="border-blue-200 shadow-sm bg-blue-50/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold text-blue-800">New Story Entry</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <input
              type="text"
              placeholder="Entry title"
              value={newEntry.title}
              onChange={e => setNewEntry(p => ({ ...p, title: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            />
            <textarea
              placeholder="Tell your story…"
              value={newEntry.content}
              onChange={e => setNewEntry(p => ({ ...p, content: e.target.value }))}
              rows={4}
              className="w-full px-3 py-2 text-sm border border-blue-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            />
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Tags (comma separated)"
                value={newEntry.tags}
                onChange={e => setNewEntry(p => ({ ...p, tags: e.target.value }))}
                className="flex-1 px-3 py-2 text-sm border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
              <select
                value={newEntry.mood}
                onChange={e => setNewEntry(p => ({ ...p, mood: e.target.value as any }))}
                className="px-3 py-2 text-sm border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="positive">😊 Positive</option>
                <option value="neutral">😐 Neutral</option>
                <option value="difficult">😔 Difficult</option>
              </select>
            </div>
            <div className="flex gap-2">
              <Button size="sm" className="gap-2 bg-blue-600 hover:bg-blue-700" onClick={handleAdd}>
                <Save className="w-3.5 h-3.5" /> Save Entry
              </Button>
              <Button size="sm" variant="outline" onClick={() => setAdding(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Timeline */}
      <div className="relative space-y-4">
        <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gray-200 rounded-full" />
        {entries.map((entry, i) => (
          <div key={entry.id} className="relative flex gap-4 pl-12">
            <div className="absolute left-3 w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow" style={{ top: 18 }} />
            <Card className="flex-1 border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h3 className="text-sm font-semibold text-gray-900">{entry.title}</h3>
                      {entry.mood && (
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${moodColors[entry.mood]}`}>
                          {moodLabels[entry.mood]}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2">
                      <Calendar className="w-3 h-3" />
                      {entry.date}
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{entry.content}</p>
                    {entry.tags.length > 0 && (
                      <div className="flex gap-1.5 mt-3 flex-wrap">
                        {entry.tags.map(tag => (
                          <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                        ))}
                      </div>
                    )}
                  </div>
                  <button onClick={() => handleDelete(entry.id)} className="text-gray-300 hover:text-red-400 transition-colors shrink-0 p-1">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      {entries.length === 0 && (
        <div className="text-center py-16">
          <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">Your story starts here</p>
          <p className="text-gray-400 text-sm">Add your first entry to document your journey</p>
        </div>
      )}
    </div>
  )
}
