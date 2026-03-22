import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { FileQuestion } from 'lucide-react'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="text-center space-y-5">
        <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto">
          <FileQuestion className="w-10 h-10 text-blue-500" />
        </div>
        <div>
          <h1 className="text-4xl font-bold text-gray-900">404</h1>
          <p className="text-gray-500 mt-2">This page doesn't exist.</p>
        </div>
        <div className="flex gap-3 justify-center">
          <Button onClick={() => navigate(-1)} variant="outline">Go Back</Button>
          <Button onClick={() => navigate('/dashboard')} className="bg-blue-600 hover:bg-blue-700">Dashboard</Button>
        </div>
      </div>
    </div>
  )
}
