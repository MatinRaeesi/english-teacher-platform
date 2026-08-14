import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import Home from "../pages/public/Home/Home";
import About from "../pages/public/About/About";
import Contact from "../pages/public/Contact/Contact";
import Courses from "../pages/public/Courses/Courses";
import Login from "../pages/public/Login/Login";
import Register from "../pages/public/Register/Register";
import NotFound from "../pages/public/NotFound/NotFound";
import Maintenance from "../pages/public/Maintenance/Maintenance";
import Resources from "../pages/public/Resources/Resources";
import ResourceDetail from "../pages/public/Resources/ResourceDetail";

/* Student */
import StudentDashboard from "../pages/student/Dashboard/Dashboard";
import StudentCourses from "../pages/student/Courses/Courses";
import Messages from "../pages/student/Messages/Messages";
import Assignments from "../pages/student/Assignments/Assignments";
import Profile from "../pages/student/Profile/Profile";
import Settings from "../pages/student/Settings/Settings";
import Files from "../pages/student/Files/Files";
import Calendar from "../pages/student/Calendar/Calendar";

/* Teacher */
import TeacherDashboard from "../pages/teacher/Dashboard/Dashboard";
import TeacherStudents from "../pages/teacher/Students/Students";
import TeacherCourses from "../pages/teacher/Courses/Courses";
import TeacherAssignments from "../pages/teacher/Assignments/Assignments";
import TeacherMessages from "../pages/teacher/Messages/Messages";
import TeacherUploads from "../pages/teacher/Uploads/Uploads";
import TeacherProfile from "../pages/teacher/Profile/Profile";
import TeacherSettings from "../pages/teacher/Settings/Settings";
import TeacherSchedule from "../pages/teacher/Schedule/Schedule";
import TeacherResources from "../pages/teacher/Resources/Resources";
import TeacherSubmissions from "../pages/teacher/Submissions/Submissions";

/* Admin */
import AdminDashboard from "../pages/admin/Dashboard/Dashboard";
import AdminUsers from "../pages/admin/Users/Users";
import AdminCourses from "../pages/admin/Courses/Courses";
import AdminFiles from "../pages/admin/Files/Files";
import AdminReports from "../pages/admin/Reports/Reports";
import AdminSettings from "../pages/admin/Settings/Settings";
import AdminResources from "../pages/admin/Resources/Resources";

import PrivateRoute from "./PrivateRoute";
import PublicRoute from "./PublicRoute";
import useAuth from "../hooks/useAuth";
import useSettings from "../hooks/useSettings";

const AppRoutes = () => {
  const { user } = useAuth();
  const { settings } = useSettings();

  const isMaintenanceBlocked =
    settings?.maintenanceMode && (!user || user.role !== "admin");

  if (isMaintenanceBlocked) {
    return (
      <BrowserRouter>
        <Routes>
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route path="*" element={<Maintenance />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* ---------- Public ---------- */}

        <Route element={<MainLayout />}>
          <Route index element={<Home />} />

          <Route path="about" element={<About />} />

          <Route path="courses" element={<Courses />} />

          <Route path="resources" element={<Resources />} />

          <Route path="resources/:slug" element={<ResourceDetail />} />

          <Route path="contact" element={<Contact />} />

          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />

          <Route
            path="/register"
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            }
          />
        </Route>

        {/* ---------- Student ---------- */}

        <Route
          path="/student"
          element={
            <PrivateRoute role="student">
              <DashboardLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<StudentDashboard />} />

          <Route path="courses" element={<StudentCourses />} />

          <Route path="messages" element={<Messages />} />

          <Route path="assignments" element={<Assignments />} />

          <Route path="files" element={<Files />} />

          <Route path="calendar" element={<Calendar />} />

          <Route path="profile" element={<Profile />} />

          <Route path="settings" element={<Settings />} />
        </Route>

        {/* ---------- Teacher ---------- */}

        <Route
          path="/teacher"
          element={
            <PrivateRoute role="teacher">
              <DashboardLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<TeacherDashboard />} />
          <Route path="students" element={<TeacherStudents />} />
          <Route path="courses" element={<TeacherCourses />} />
          <Route path="assignments" element={<TeacherAssignments />} />
          <Route path="assignments/:id/submissions" element={<TeacherSubmissions />} />
          <Route path="messages" element={<TeacherMessages />} />
          <Route path="uploads" element={<TeacherUploads />} />
          <Route path="profile" element={<TeacherProfile />} />
          <Route path="settings" element={<TeacherSettings />} />
          <Route path="schedule" element={<TeacherSchedule />} />
          <Route path="resources" element={<TeacherResources />} />
        </Route>

        {/* ---------- Admin ---------- */}

        <Route
          path="/admin"
          element={
            <PrivateRoute role="admin">
              <DashboardLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="courses" element={<AdminCourses />} />
          <Route path="files" element={<AdminFiles />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="resources" element={<AdminResources />} />
        </Route>

        {/* ---------- 404 ---------- */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
