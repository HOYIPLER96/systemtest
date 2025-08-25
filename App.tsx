import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './AuthContext'
import ProtectedRoute from './ProtectedRoute'
import MainLayout from './MainLayout'
import Login from './Login'
import Dashboard from './Dashboard'
import DataImport from './DataImport'
import FeeCollection from './FeeCollection'
import Reports from './Reports'
import Settings from './Settings'
import UserGuide from './UserGuide'
import StudentManagement from './StudentManagement'

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Routes>
        {/* 登录页面 */}
        <Route path="/login" element={<Login />} />
        
        {/* 受保护的路由 */}
        <Route path="/" element={
          <ProtectedRoute>
            <MainLayout>
              <Dashboard />
            </MainLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <MainLayout>
              <Dashboard />
            </MainLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/fee-collection" element={
          <ProtectedRoute>
            <MainLayout>
              <FeeCollection />
            </MainLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/data-import" element={
          <ProtectedRoute>
            <MainLayout>
              <DataImport />
            </MainLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/student-management" element={
          <ProtectedRoute>
            <MainLayout>
              <StudentManagement />
            </MainLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/reports" element={
          <ProtectedRoute>
            <MainLayout>
              <Reports />
            </MainLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/settings" element={
          <ProtectedRoute>
            <MainLayout>
              <Settings />
            </MainLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/user-guide" element={
          <ProtectedRoute>
            <MainLayout>
              <UserGuide />
            </MainLayout>
          </ProtectedRoute>
        } />
        
        {/* 默认重定向到登录页面 */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AuthProvider>
  )
}

export default App


