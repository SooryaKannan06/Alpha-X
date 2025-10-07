
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { RequestProvider } from './context/RequestContext';
import { NotificationProvider } from './context/NotificationContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import StudentPage from './pages/StudentPage';
import TeacherPage from './pages/TeacherPage';
import HODPage from './pages/HODPage';
import ApplyLeavePage from './pages/ApplyLeavePage';
import ApplyODPage from './pages/ApplyODPage';
import NotFoundPage from './pages/NotFoundPage';
import { UserRole } from './types';

function App() {
  return (
    <AuthProvider>
      <RequestProvider>
        <NotificationProvider>
          <HashRouter>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              
              <Route path="/student" element={
                <ProtectedRoute roles={[UserRole.STUDENT]}>
                  <StudentPage />
                </ProtectedRoute>
              } />
              <Route path="/student/apply-leave" element={
                <ProtectedRoute roles={[UserRole.STUDENT]}>
                  <ApplyLeavePage />
                </ProtectedRoute>
              } />
              <Route path="/student/apply-od" element={
                <ProtectedRoute roles={[UserRole.STUDENT]}>
                  <ApplyODPage />
                </ProtectedRoute>
              } />

              <Route path="/teacher" element={
                <ProtectedRoute roles={[UserRole.TEACHER]}>
                  <TeacherPage />
                </ProtectedRoute>
              } />
              
              <Route path="/hod" element={
                <ProtectedRoute roles={[UserRole.HOD]}>
                  <HODPage />
                </ProtectedRoute>
              } />

              <Route path="/" element={<Navigate to="/login" />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </HashRouter>
        </NotificationProvider>
      </RequestProvider>
    </AuthProvider>
  );
}

export default App;
