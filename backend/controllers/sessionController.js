const Session = require("../models/Session");
const Course = require("../models/Course");
const User = require("../models/User");
const Notification = require("../models/Notification");
const { notifyUser } = require("../services/notificationDispatcher");

// GET /api/sessions
const getSessions = async (req, res) => {
  try {
    let sessions;

    if (req.user.role === "student") {
      const courses = await Course.find({ students: req.user._id }).select("_id");
      const courseIds = courses.map((c) => c._id);

      sessions = await Session.find({
        course: { $in: courseIds },
        $or: [{ assignedTo: null }, { assignedTo: req.user._id }],
      })
        .populate("course", "title")
        .populate("teacher", "fullName")
        .sort({ startTime: 1 });
    } else if (req.user.role === "teacher") {
      const rawSessions = await Session.find({ teacher: req.user._id })
        .populate("course", "title students")
        .populate("assignedTo", "fullName")
        .sort({ startTime: 1 });

      sessions = rawSessions.map((s) => ({
        _id: s._id,
        title: s.title,
        course: s.course?.title,
        startTime: s.startTime,
        duration: s.duration,
        mode: s.mode,
        meetingLink: s.meetingLink,
        assignedTo: s.assignedTo ? s.assignedTo.fullName : null,
        studentsCount: s.assignedTo ? 1 : s.course?.students?.length || 0,
      }));
    } else {
      sessions = await Session.find()
        .populate("course", "title")
        .populate("teacher", "fullName")
        .sort({ startTime: 1 });
    }

    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: "خطا در دریافت برنامه کلاس‌ها" });
  }
};

// POST /api/sessions
const createSession = async (req, res) => {
  try {
    const { title, course, assignedTo, startTime, duration, mode, meetingLink } = req.body;

    if (!title || !course || !startTime) {
      return res
        .status(400)
        .json({ message: "عنوان، دوره و زمان کلاس الزامی است" });
    }

    const courseDoc = await Course.findById(course).populate(
      "students",
      "fullName email preferences"
    );
    if (!courseDoc) {
      return res.status(404).json({ message: "دوره یافت نشد" });
    }
    if (courseDoc.teacher.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "اجازه ثبت کلاس برای این دوره را ندارید" });
    }

    const session = await Session.create({
      title,
      course,
      teacher: req.user._id,
      assignedTo: assignedTo || null,
      startTime,
      duration: duration || 60,
      mode: mode || "online",
      meetingLink,
    });

    const targets = assignedTo
      ? courseDoc.students.filter((s) => s._id.toString() === assignedTo)
      : courseDoc.students;

    const dateFa = new Date(startTime).toLocaleString("fa-IR", {
      dateStyle: "short",
      timeStyle: "short",
    });

    for (const student of targets) {
      await Notification.create({
        user: student._id,
        title: "کلاس جدید",
        message: `کلاس «${title}» برای شما برنامه‌ریزی شد. زمان: ${dateFa}`,
        type: "course",
        link: "/student/calendar",
      });

      await notifyUser(student, {
        subject: "کلاس جدید",
        message: `کلاس «${title}» برای شما برنامه‌ریزی شد. زمان: ${dateFa}`,
      });
    }

    res.status(201).json(session);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/sessions/:id/attend
const markAttendance = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) {
      return res.status(404).json({ message: "کلاس یافت نشد" });
    }

    const alreadyAttended = session.attendees.some(
      (id) => id.toString() === req.user._id.toString()
    );
    if (alreadyAttended) {
      return res.json({ message: "حضور شما قبلاً ثبت شده", studyHours: req.user.studyHours });
    }

    session.attendees.push(req.user._id);
    await session.save();

    const user = await User.findById(req.user._id);
    user.studyHours = (user.studyHours || 0) + session.duration / 60;
    await user.save();

    res.json({ message: "حضور با موفقیت ثبت شد", studyHours: user.studyHours });
  } catch (error) {
    res.status(500).json({ message: "خطا در ثبت حضور" });
  }
};

module.exports = { getSessions, createSession, markAttendance };