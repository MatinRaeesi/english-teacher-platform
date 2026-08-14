export const adminDashboardStats = [
  { id: 1, label: "کل کاربران", value: 248, icon: "users" },
  { id: 2, label: "دوره‌های فعال", value: 12, icon: "courses" },
  { id: 3, label: "اساتید", value: 9, icon: "teachers" },
  { id: 4, label: "درخواست‌های بررسی‌نشده", value: 4, icon: "reports" },
];

export const adminRecentUsers = [
  {
    id: 1,
    fullName: "علی محمدی",
    role: "student",
    joinedAt: "2026-07-18",
  },
  {
    id: 2,
    fullName: "سارا احمدی",
    role: "teacher",
    joinedAt: "2026-07-17",
  },
  {
    id: 3,
    fullName: "محمد رضایی",
    role: "student",
    joinedAt: "2026-07-15",
  },
  {
    id: 4,
    fullName: "نگار کریمی",
    role: "teacher",
    joinedAt: "2026-07-12",
  },
];

export const adminRecentCourses = [
  {
    id: 1,
    title: "IELTS Prep",
    teacher: "نگار کریمی",
    studentsCount: 22,
    status: "draft",
  },
  {
    id: 2,
    title: "Advanced Conversation",
    teacher: "سارا احمدی",
    studentsCount: 12,
    status: "active",
  },
  {
    id: 3,
    title: "Beginner English",
    teacher: "نگار کریمی",
    studentsCount: 15,
    status: "active",
  },
];