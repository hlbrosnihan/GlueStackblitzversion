export interface Folder {
  id: string
  name: string
  documentCount: number
  createdAt: string
  color: string
  sharedWith: string[]
}

export const mockFolders: Folder[] = [
  { id: 'f1', name: 'Identity Documents', documentCount: 2, createdAt: '2024-01-10', color: '#3B82F6', sharedWith: ['Social Worker'] },
  { id: 'f2', name: 'Medical Records', documentCount: 2, createdAt: '2024-01-28', color: '#10B981', sharedWith: ['Dr. Johnson', 'Dr. Smith'] },
  { id: 'f3', name: 'Housing', documentCount: 1, createdAt: '2024-02-08', color: '#F59E0B', sharedWith: ['Housing Authority'] },
  { id: 'f4', name: 'Education', documentCount: 1, createdAt: '2024-02-18', color: '#8B5CF6', sharedWith: ['School Administration'] },
  { id: 'f5', name: 'Financial', documentCount: 1, createdAt: '2024-02-28', color: '#EF4444', sharedWith: ['Benefits Office'] },
]
