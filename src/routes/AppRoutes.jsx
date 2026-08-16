import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import Loader from "../components/ui/Loader/Loader";

const Home = lazy(() => import("../pages/public/Home/Home"));
const About = lazy(() => import("../pages/public/About/About"));
const Contact = lazy(() => import("../pages/public/Contact/Contact"));
const Courses = lazy(() => import("../pages/public/Courses/Courses"));
const Login = lazy(() => import("../pages/public/Login/Login"));
const Register = lazy(() => import("../pages/public/Register/Register"));
const NotFound = lazy(() => import("../pages/public/NotFound/NotFound"));
const Maintenance = lazy(() => import("../pages/public/Maintenance/Maintenance"));
const Resources = lazy(() => import("../pages/public/Resources/Resources"));
const ResourceDetail = lazy(() => import("../pages/public/Resources/ResourceDetail"));

/* Student */
const StudentDashboard = lazy(() => import("../pages/student/Dashboard/Dashboard"));
const StudentCourses = lazy(() => import("../pages/student/Courses/Courses"));
const Messages = lazy(() => import("../pages/student/Messages/Messages"));
const Assignments = lazy(() => import("../pages/student/Assignments/Assignments"));
const Profile = lazy(() => import("../pages/student/Profile/Profile"));
const Settings = lazy(() => import("../pages/student/Settings/Settings"));
const Files = lazy(() => import("../pages/student/Files/Files"));
const Calendar = lazy(() => import("../pages/student/Calendar/Calendar"));

/* Teacher */
const TeacherDashboard = lazy(() => import("../pages/teacher/Dashboard/Dashboard"));
const TeacherStudents = lazy(() => import("../pages/teacher/Students/Students"));
const TeacherCourses = lazy(() => import("../pages/teacher/Courses/Courses"));
const TeacherAssignments = lazy(() => import("../pages/teacher/Assignments/Assignments"));
const TeacherMessages = lazy(() => import("../pages/teacher/Messages/Messages"));
const TeacherUploads = lazy(() => import("../pages/teacher/Uploads/Uploads"));
const TeacherProfile = lazy(() => import("../pages/teacher/Profile/Profile"));
const TeacherSettings = lazy(() => import("../pages/teacher/Settings/Settings"));
const TeacherSchedule = lazy(() => import("../pages/teacher/Schedule/Schedule"));
const TeacherResources = lazy(() => import("../pages/teacher/Resources/Resources"));
const TeacherSubmissions = lazy(() => import("../pages/teacher/Submissions/Submissions"));

/* Admin */
const AdminDashboard = lazy(() => import("../pages/admin/Dashboard/Dashboard"));
const AdminUsers = lazy(() => import("../pages/admin/Users/Users"));
const AdminCourses = lazy(() => import("../pages/admin/Courses/Courses"));
const AdminFiles = lazy(() => import("../pages/admin/Files/Files"));
const AdminReports = lazy(() => import("../pages/admin/Reports/Reports"));
const AdminSettings = lazy(() => import("../pages/admin/Settings/Settings"));
const AdminResources = lazy(() => import("../pages/admin/Resources/Resources"));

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
        <Suspense fallback={<Loader fullPage />}>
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
        </Suspense>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <Suspense fallback={<Loader fullPage />}>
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
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRoutes;