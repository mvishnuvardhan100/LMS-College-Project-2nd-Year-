import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './components/Login';
import Home from './pages/Home';
import Unauthorized from './pages/Unauthorized';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminCourses from './pages/admin/AdminCourses';
import AdminAnalytics from './pages/admin/AdminAnalytics';

// Instructor Pages
import InstructorDashboard from './pages/instructor/InstructorDashboard';
import InstructorCourses from './pages/instructor/InstructorCourses';
import InstructorStudents from './pages/instructor/InstructorStudents';
import InstructorAssignments from './pages/instructor/InstructorAssignments';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import StudentCourses from './pages/student/StudentCourses';
import StudentAssignments from './pages/student/StudentAssignments';
import StudentGrades from './pages/student/StudentGrades';

// Content Creator Pages
import ContentCreatorDashboard from './pages/contentCreator/ContentCreatorDashboard';
import ContentCreatorContent from './pages/contentCreator/ContentCreatorContent';
import ContentCreatorCreate from './pages/contentCreator/ContentCreatorCreate';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Protected Routes with Layout */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="courses" element={<AdminCourses />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="" element={<Navigate to="/admin/dashboard" replace />} />
          </Route>

          <Route
            path="/instructor/*"
            element={
              <ProtectedRoute allowedRoles={['instructor']}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<InstructorDashboard />} />
            <Route path="courses" element={<InstructorCourses />} />
            <Route path="students" element={<InstructorStudents />} />
            <Route path="assignments" element={<InstructorAssignments />} />
            <Route path="" element={<Navigate to="/instructor/dashboard" replace />} />
          </Route>

          <Route
            path="/student/*"
            element={
              <ProtectedRoute allowedRoles={['student']}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="courses" element={<StudentCourses />} />
            <Route path="assignments" element={<StudentAssignments />} />
            <Route path="grades" element={<StudentGrades />} />
            <Route path="" element={<Navigate to="/student/dashboard" replace />} />
          </Route>

          <Route
            path="/content-creator/*"
            element={
              <ProtectedRoute allowedRoles={['contentCreator']}>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<ContentCreatorDashboard />} />
            <Route path="content" element={<ContentCreatorContent />} />
            <Route path="create" element={<ContentCreatorCreate />} />
            <Route path="" element={<Navigate to="/content-creator/dashboard" replace />} />
          </Route>

          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
