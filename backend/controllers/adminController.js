const User = require("../models/User");
const Course = require("../models/Course");
const Report = require("../models/Report");

// GET /api/admin/dashboard  (فقط ادمین)
exports.getDashboard = async (req, res) => {
  try {
    const [totalUsers, activeCourses, teachersCount, pendingReports] =
      await Promise.all([
        User.countDocuments(),
        Course.countDocuments({ status: "active" }),
        User.countDocuments({ role: "teacher" }),
        Report.countDocuments({ status: "pending" }),
      ]);

    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("fullName role createdAt");

    const recentCoursesRaw = await Course.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("teacher", "fullName")
      .select("title teacher students status createdAt");

    const recentCourses = recentCoursesRaw.map((c) => ({
      _id: c._id,
      title: c.title,
      teacherName: c.teacher?.fullName || "—",
      studentsCount: c.students?.length || 0,
      status: c.status,
    }));

    res.json({
      stats: { totalUsers, activeCourses, teachersCount, pendingReports },
      recentUsers,
      recentCourses,
    });
  } catch (err) {
    res.status(500).json({ message: "خطا در دریافت اطلاعات داشبورد" });
  }
};