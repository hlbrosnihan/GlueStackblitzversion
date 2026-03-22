export interface Document {
  id: string
  name: string
  type: 'pdf' | 'image' | 'doc' | 'spreadsheet'
  size: string
  uploadedAt: string
  sharedWith: string[]
  category: string
  folderId?: string
  description?: string
  status: 'active' | 'pending' | 'archived'
}

export const mockDocuments: Document[] = [
  { id: '1', name: 'Birth Certificate.pdf', type: 'pdf', size: '245 KB', uploadedAt: '2024-01-15', sharedWith: ['Dr. Smith', 'Social Worker'], category: 'Identity', description: 'Official birth certificate', status: 'active' },
  { id: '2', name: 'Passport Copy.pdf', type: 'pdf', size: '1.2 MB', uploadedAt: '2024-01-20', sharedWith: ['Immigration Office'], category: 'Identity', description: 'Current passport scan', status: 'active' },
  { id: '3', name: 'Medical History.pdf', type: 'pdf', size: '3.4 MB', uploadedAt: '2024-02-01', sharedWith: ['Dr. Johnson', 'Dr. Smith'], category: 'Medical', description: 'Full medical history summary', status: 'active' },
  { id: '4', name: 'Housing Application.pdf', type: 'pdf', size: '890 KB', uploadedAt: '2024-02-10', sharedWith: ['Housing Authority'], category: 'Housing', description: 'Social housing application form', status: 'pending' },
  { id: '5', name: 'Employment Letter.pdf', type: 'pdf', size: '120 KB', uploadedAt: '2024-02-15', sharedWith: [], category: 'Employment', description: 'Reference letter from employer', status: 'active' },
  { id: '6', name: 'School Records.pdf', type: 'pdf', size: '2.1 MB', uploadedAt: '2024-02-20', sharedWith: ['School Administration'], category: 'Education', description: 'Academic transcripts and records', status: 'active' },
  { id: '7', name: 'Bank Statement.pdf', type: 'pdf', size: '450 KB', uploadedAt: '2024-03-01', sharedWith: ['Benefits Office'], category: 'Financial', description: 'Last 3 months bank statements', status: 'active' },
  { id: '8', name: 'Vaccination Record.pdf', type: 'pdf', size: '320 KB', uploadedAt: '2024-03-05', sharedWith: ['Dr. Johnson', 'School Administration'], category: 'Medical', description: 'Full vaccination history', status: 'active' },
]

export const documentCategories = ['All', 'Identity', 'Medical', 'Housing', 'Employment', 'Education', 'Financial']
