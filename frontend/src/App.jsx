import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import CoursesList from './pages/CoursesList';
import CourseCreate from './pages/CourseCreate';
import CourseDetail from './pages/CourseDetail';
import CourseLessons from './pages/CourseLessons';
import AssignmentsBoard from './pages/AssignmentsBoard';
import AssignmentCreate from './pages/AssignmentCreate';
import AssignmentSubmit from './pages/AssignmentSubmit';
import AssignmentSubmissions from './pages/AssignmentSubmissions';
import SupportTickets from './pages/SupportTickets';
import NotificationsCenter from './pages/NotificationsCenter';
import MessagingCenter from './pages/MessagingCenter';
import AdminDashboard from './pages/AdminDashboard';
import CounselorDashboard from './pages/CounselorDashboard';
import ITDashboard from './pages/ITDashboard';
import useAuth from './hooks/useAuth';

const withLayout = (component) => <DashboardLayout>{component}</DashboardLayout>;

export default function App() {
  const { user } = useAuth();

  const getHomeRoute = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'teacher': return '/dashboard/teacher';
      case 'admin': return '/dashboard/admin';
      case 'counselor': return '/dashboard/counselor';
      case 'it': return '/dashboard/it';
      default: return '/dashboard/student';
    }
  };

  return (
    <Routes>
      <Route path="/" element={<Navigate to={getHomeRoute()} replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard/student"
        element={
          <ProtectedRoute roles={['student', 'teacher']}>
            {withLayout(<StudentDashboard />)}
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/teacher"
        element={
          <ProtectedRoute roles={['teacher']}>
            {withLayout(<TeacherDashboard />)}
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/admin"
        element={
          <ProtectedRoute roles={['admin']}>
            {withLayout(<AdminDashboard />)}
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/counselor"
        element={
          <ProtectedRoute roles={['counselor']}>
            {withLayout(<CounselorDashboard />)}
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/it"
        element={
          <ProtectedRoute roles={['it']}>
            {withLayout(<ITDashboard />)}
          </ProtectedRoute>
        }
      />

      <Route
        path="/courses"
        element={
          <ProtectedRoute roles={['student', 'teacher']}>
            {withLayout(<CoursesList />)}
          </ProtectedRoute>
        }
      />
      <Route
        path="/courses/create"
        element={
          <ProtectedRoute roles={['teacher']}>
            {withLayout(<CourseCreate />)}
          </ProtectedRoute>
        }
      />
      <Route
        path="/courses/:courseId"
        element={
          <ProtectedRoute roles={['student', 'teacher']}>
            {withLayout(<CourseDetail />)}
          </ProtectedRoute>
        }
      />
      <Route
        path="/courses/:courseId/lessons"
        element={
          <ProtectedRoute roles={['student', 'teacher']}>
            {withLayout(<CourseLessons />)}
          </ProtectedRoute>
        }
      />

      <Route
        path="/assignments"
        element={
          <ProtectedRoute roles={['student', 'teacher']}>
            {withLayout(<AssignmentsBoard />)}
          </ProtectedRoute>
        }
      />
      <Route
        path="/assignments/create"
        element={
          <ProtectedRoute roles={['teacher']}>
            {withLayout(<AssignmentCreate />)}
          </ProtectedRoute>
        }
      />
      <Route
        path="/assignments/:assignmentId/submit"
        element={
          <ProtectedRoute roles={['student']}>
            {withLayout(<AssignmentSubmit />)}
          </ProtectedRoute>
        }
      />
      <Route
        path="/assignments/:assignmentId/submissions"
        element={
          <ProtectedRoute roles={['teacher']}>
            {withLayout(<AssignmentSubmissions />)}
          </ProtectedRoute>
        }
      />

      <Route
        path="/support"
        element={
          <ProtectedRoute roles={['student', 'teacher', 'it']}>
            {withLayout(<SupportTickets />)}
          </ProtectedRoute>
        }
      />

      <Route
        path="/messages"
        element={
          <ProtectedRoute roles={['student', 'teacher', 'admin', 'counselor', 'it']}>
            {withLayout(<MessagingCenter />)}
          </ProtectedRoute>
        }
      />

      <Route
        path="/notifications"
        element={
          <ProtectedRoute roles={['student', 'teacher', 'admin', 'counselor', 'it']}>
            {withLayout(<NotificationsCenter />)}
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/dashboard/student" replace />} />
    </Routes>
  );
}
