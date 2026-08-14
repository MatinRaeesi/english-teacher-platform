const Course = require("../models/Course");
const Assignment = require("../models/Assignment");
const Session = require("../models/Session");
const Rating = require("../models/Rating");

const computeStudentProgress = async (courseId, studentId) => {
  const assignments = await Assignment.find({
    course: courseId,
    isArchived: false,
    $or: [{ assignedTo: null }, { assignedTo: studentId }],
  });
  const totalAssignments = assignments.length;
  const completedAssignments = assignments.filter((a) =>
    a.submissions.some((s) => s.student.toString() === studentId.toString())
  ).length;
  const assignmentRate = totalAssignments > 0 ? completedAssignments / totalAssignments : null;

  const pastSessions = await Session.find({ course: courseId, startTime: { $lt: new Date() } });
  const totalSessions = pastSessions.length;
  const attendedSessions = pastSessions.filter((s) =>
    s.attendees.some((id) => id.toString() === studentId.toString())
  ).length;
  const attendanceRate = totalSessions > 0 ? attendedSessions / totalSessions : null;

  const rates = [assignmentRate, attendanceRate].filter((r) => r !== null);
  if (rates.length === 0) return 0;

  const avg = rates.reduce((sum, r) => sum + r, 0) / rates.length;
  return Math.round(avg * 100);
};

// GET /api/courses
const getCourses = async (req, res) => {
  try {
    const filter = {};
    if (req.user.role === "teacher") filter.teacher = req.user._id;
    if (req.user.role === "student") filter.students = req.user._id;
    if (req.query.status) filter.status = req.query.status;

    const courses = await Course.find(filter)
      .populate("teacher", "fullName avatarUrl")
      .populate("students", "fullName email")
      .sort({ createdAt: -1 });

    if (req.user.role === "student") {
      const withProgress = await Promise.all(
        courses.map(async (c) => {
          const progress = await computeStudentProgress(c._id, req.user._id);
          return { ...c.toObject(), progress };
        })
      );
      return res.json(withProgress);
    }

    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/courses/:id
const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate("teacher", "fullName avatarUrl specialty")
      .populate("students", "fullName email");

    if (!course) {
      res.status(404);
      throw new Error("دوره یافت نشد");
    }

    const isOwnerTeacher = req.user.role === "teacher" && course.teacher._id.toString() === req.user._id.toString();
    const isEnrolledStudent =
      req.user.role === "student" && course.students.some((s) => s._id.toString() === req.user._id.toString());

    if (req.user.role !== "admin" && !isOwnerTeacher && !isEnrolledStudent) {
      res.status(403);
      throw new Error("دسترسی به این دوره را ندارید");
    }

    const courseData = course.toObject();

    if (req.user.role === "student") {
      courseData.progress = await computeStudentProgress(course._id, req.user._id);
    }

    res.json(courseData);
  } catch (error) {
    res.status(res.statusCode === 200 ? 500 : res.statusCode).json({
      message: error.message,
    });
  }
};

const createCourse = async (req, res) => {
  try {
    const { title, level, lessonsCount, schedule, description, resources } = req.body;

    const course = await Course.create({
      title,
      level,
      lessonsCount,
      schedule,
      description,
      resources: resources ? JSON.parse(resources) : [],
      image: req.file ? `/uploads/${req.file.filename}` : undefined,
      teacher: req.user.role === "teacher" ? req.user._id : req.body.teacher,
      status: "draft",
    });

    res.status(201).json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateCourseStatus = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404);
      throw new Error("دوره یافت نشد");
    }

    if (
      req.user.role === "teacher" &&
      course.teacher.toString() !== req.user._id.toString()
    ) {
      res.status(403);
      throw new Error("اجازه ویرایش این دوره را ندارید");
    }

    course.status = course.status === "active" ? "draft" : "active";
    await course.save();

    res.json(course);
  } catch (error) {
    res.status(res.statusCode === 200 ? 500 : res.statusCode).json({
      message: error.message,
    });
  }
};

const enrollStudent = async (req, res) => {
  try {
    const { studentId } = req.body;
    const course = await Course.findById(req.params.id);

    if (!course) {
      res.status(404);
      throw new Error("دوره یافت نشد");
    }

    if (!course.students.includes(studentId)) {
      course.students.push(studentId);
      await course.save();
    }

    res.json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/courses/performance  (فقط ادمین)
const getCoursePerformance = async (req, res) => {
  try {
    const courses = await Course.find().populate("students", "_id");

    const performance = await Promise.all(
      courses.map(async (course) => {
        let completionRate = 0;
        if (course.students.length > 0) {
          const progresses = await Promise.all(
            course.students.map((s) => computeStudentProgress(course._id, s._id))
          );
          completionRate = Math.round(
            progresses.reduce((sum, p) => sum + p, 0) / progresses.length
          );
        }

        const ratings = await Rating.find({ course: course._id });
        const avgRating =
          ratings.length > 0
            ? (ratings.reduce((sum, r) => sum + r.score, 0) / ratings.length).toFixed(1)
            : null;

        return {
          _id: course._id,
          title: course.title,
          completionRate,
          avgRating,
          ratingsCount: ratings.length,
        };
      })
    );

    res.json(performance);
  } catch (error) {
    console.error("خطای getCoursePerformance:", error);
    res.status(500).json({ message: "خطا در دریافت عملکرد دوره‌ها" });
  }
};

module.exports = {
  getCourses,
  getCourseById,
  createCourse,
  updateCourseStatus,
  enrollStudent,
  getCoursePerformance,
};
