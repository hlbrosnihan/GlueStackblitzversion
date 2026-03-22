import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import DashboardLayout from './pages/DashboardLayout'
import Dashboard from './pages/Dashboard'
import DocumentsPage from './pages/DocumentsPage'
import DocumentViewer from './pages/DocumentViewer'
import ShareDocuments from './pages/ShareDocuments'
import MyStory from './pages/MyStory'
import ConsentManagement from './pages/ConsentManagement'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="documents/:id" element={<DocumentViewer />} />
        <Route path="share" element={<ShareDocuments />} />
        <Route path="my-story" element={<MyStory />} />
        <Route path="consent" element={<ConsentManagement />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
