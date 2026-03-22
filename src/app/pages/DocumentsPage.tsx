import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileText,
  Upload,
  Search,
  Grid,
  List,
  Filter,
  MoreVertical,
  FolderPlus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  mockDocuments,
  documentCategories,
  Document,
} from '@/data/mockDocuments';
import UploadDocumentDialog from '@/components/UploadDocumentDialog';
import CreateCollectionDialog from '@/components/CreateCollectionDialog';

export default function DocumentsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [view, setView] = useState<'grid' | 'list'>('list');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [docs, setDocs] = useState<Document[]>(mockDocuments);

  const filtered = docs.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || d.category === category;
    return matchSearch && matchCat;
  });

  const typeIcon = (type: string) => {
    const colors: Record<string, string> = {
      pdf: 'text-red-500 bg-red-100',
      image: 'text-blue-500 bg-blue-100',
      doc: 'text-blue-600 bg-blue-100',
      spreadsheet: 'text-green-600 bg-green-100',
    };
    return colors[type] || 'text-gray-500 bg-gray-100';
  };

  return (
    <div className="p-6 space-y-5 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">My Documents</h1>
          <p className="text-sm text-gray-500">
            {docs.length} documents stored securely
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="gap-2"
            onClick={() => setCollectionOpen(true)}
          >
            <FolderPlus className="w-4 h-4" /> New Collection
          </Button>
          <Button
            size="sm"
            className="gap-2 bg-blue-600 hover:bg-blue-700"
            onClick={() => setUploadOpen(true)}
          >
            <Upload className="w-4 h-4" /> Upload
          </Button>
        </div>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search documents…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-2 items-center">
          <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
            {documentCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                  category === cat
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setView('list')}
              className={`p-2 ${
                view === 'list'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView('grid')}
              className={`p-2 ${
                view === 'grid'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Documents */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No documents found</p>
          <p className="text-gray-400 text-sm">
            Try adjusting your search or filters
          </p>
        </div>
      ) : view === 'list' ? (
        <Card className="border-0 shadow-sm">
          <CardContent className="p-0">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">
                    Name
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 px-4 py-3 hidden sm:table-cell">
                    Category
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 px-4 py-3 hidden md:table-cell">
                    Size
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 px-4 py-3 hidden md:table-cell">
                    Date
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">
                    Status
                  </th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((doc) => (
                  <tr
                    key={doc.id}
                    className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => navigate(`/dashboard/documents/${doc.id}`)}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${typeIcon(
                            doc.type
                          )}`}
                        >
                          <FileText className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-medium text-gray-900 truncate max-w-[180px]">
                          {doc.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <span className="text-xs text-gray-500">
                        {doc.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className="text-xs text-gray-500">{doc.size}</span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className="text-xs text-gray-500">
                        {doc.uploadedAt}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={
                          doc.status === 'active'
                            ? 'default'
                            : doc.status === 'pending'
                            ? 'secondary'
                            : 'outline'
                        }
                        className="capitalize text-xs"
                      >
                        {doc.status}
                      </Badge>
                    </td>
                    <td
                      className="px-4 py-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button className="text-gray-400 hover:text-gray-600 p-1">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((doc) => (
            <Card
              key={doc.id}
              className="border-0 shadow-sm hover:shadow-md cursor-pointer transition-shadow"
              onClick={() => navigate(`/dashboard/documents/${doc.id}`)}
            >
              <CardContent className="p-4 space-y-3">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${typeIcon(
                    doc.type
                  )}`}
                >
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {doc.name}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">{doc.size}</p>
                </div>
                <Badge variant="outline" className="text-xs capitalize">
                  {doc.category}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <UploadDocumentDialog
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        onUpload={(doc) =>
          setDocs((prev) => [
            ...prev,
            {
              ...doc,
              id: String(prev.length + 1),
              type: 'pdf',
              size: 'Unknown',
              uploadedAt: new Date().toISOString().split('T')[0],
              sharedWith: [],
              status: 'active',
            },
          ])
        }
      />
      <CreateCollectionDialog
        open={collectionOpen}
        onOpenChange={setCollectionOpen}
      />
    </div>
  );
}
