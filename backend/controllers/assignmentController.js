const Assignment = require("../models/Assignment");
const Course = require("../models/Course");
const Notification = require("../models/Notification");
const { notifyUser } = require("../services/notificationDispatcher");

const archiveExpiredAssignments = async (filter) => {
  await Assignment.updateMany(
    { ...filter, dueDate: { $lt: new Date() }, isArchived: false },
    { $set: { isArchived: true, archivedAt: new Date() } },
  );
};

// GET /api/assignments
const getAssignments = async (req, res) => {
  try {
    let assignments;

    if (req.user.role === "student") {
      const courses = await Course.find({ students: req.user._id }).select(
        "_id",
      );
      const courseIds = courses.map((c) => c._id);

      await archiveExpiredAssignments({ course: { $in: courseIds } });

      const raw = await Assignment.find({
        course: { $in: courseIds },
        isArchived: false,
        $or: [{ assignedTo: null }, { assignedTo: req.user._id }],
      })
        .populate("course", "title")
        .sort({ dueDate: 1 });

      assignments = raw.map((a) => {
        const mySubmission = a.submissions.find(
          (s) => s.student.toString() === req.user._id.toString(),
        );
        return {
          _id: a._id,
          title: a.title,
          description: a.description,
          course: a.course,
          dueDate: a.dueDate,
          level: a.level,
          isClosed: a.isClosed,
          isPersonal: !!a.assignedTo,
          status: mySubmission
            ? mySubmission.status === "graded"
              ? "graded"
              : "completed"
            : "pending",
          grade: mySubmission?.grade ?? null,
        };
      });
    } else if (req.user.role === "teacher") {
      await archiveExpiredAssignments({ teacher: req.user._id });

      const raw = await Assignment.find({
        teacher: req.user._id,
        isArchived: false,
      })
        .populate("course", "title students")
        .populate("assignedTo", "fullName")
        .sort({ dueDate: 1 });

      assignments = raw.map((a) => ({
        _id: a._id,
        title: a.title,
        description: a.description,
        course: a.course?.title,
        dueDate: a.dueDate,
        level: a.level,
        isClosed: a.isClosed,
        assignedTo: a.assignedTo ? a.assignedTo.fullName : null,
        submissions: a.submissions.length,
        total: a.assignedTo ? 1 : a.course?.students?.length || 0,
      }));
    } else {
      assignments = await Assignment.find({ isArchived: false })
        .populate("course", "title")
        .populate("teacher", "fullName")
        .sort({ dueDate: 1 });
    }

    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: "خطا در دریافت تکالیف" });
  }
};

// GET /api/assignments/archived?search=...
const getArchivedAssignments = async (req, res) => {
  try {
    const { search } = req.query;
    const filter = { teacher: req.user._id, isArchived: true };
    if (search) filter.title = { $regex: search, $options: "i" };

    const raw = await Assignment.find(filter)
      .populate("course", "title")
      .populate("assignedTo", "fullName")
      .sort({ archivedAt: -1 });

    res.json(
      raw.map((a) => ({
        _id: a._id,
        title: a.title,
        course: a.course?.title,
        dueDate: a.dueDate,
        archivedAt: a.archivedAt,
        level: a.level,
        assignedTo: a.assignedTo ? a.assignedTo.fullName : null,
        submissions: a.submissions.length,
      })),
    );
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/assignments/:id/submissions
const getAssignmentSubmissions = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id).populate(
      "submissions.student",
      "fullName email"
    );
    if (!assignment) {
      return res.status(404).json({ message: "تکلیف یافت نشد" });
    }

    if (assignment.teacher.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "اجازه مشاهده این تکلیف را ندارید" });
    }

    res.json({
      title: assignment.title,
      dueDate: assignment.dueDate,
      submissions: assignment.submissions.map((s) => ({
        student: s.student?.fullName || "نامشخص",
        email: s.student?.email,
        submittedAt: s.submittedAt,
        textAnswer: s.textAnswer,
        fileUrl: s.fileUrl,
        status: s.status,
        grade: s.grade,
        feedback: s.feedback,
      })),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/assignments
const createAssignment = async (req, res) => {
  try {
    const { title, description, course, dueDate, assignedTo, level } = req.body;

    if (!title || !course || !dueDate) {
      return res
        .status(400)
        .json({ message: "عنوان، دوره و مهلت ارسال الزامی است" });
    }

    const courseDoc = await Course.findById(course).populate(
      "students",
      "fullName email phone preferences",
    );
    if (!courseDoc) {
      return res.status(404).json({ message: "دوره یافت نشد" });
    }
    if (courseDoc.teacher.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "اجازه ثبت تکلیف برای این دوره را ندارید" });
    }

    const assignment = await Assignment.create({
      title,
      description,
      course,
      teacher: req.user._id,
      dueDate,
      assignedTo: assignedTo || null,
      level: level || courseDoc.level,
    });

    const targets = assignedTo
      ? courseDoc.students.filter((s) => s._id.toString() === assignedTo)
      : courseDoc.students;

    const dueDateFa = new Date(dueDate).toLocaleDateString("fa-IR");

    for (const student of targets) {
      await Notification.create({
        user: student._id,
        title: "تکلیف جدید",
        message: `تکلیف «${title}» برای شما ثبت شد. مهلت: ${dueDateFa}`,
        type: "assignment",
        link: "/student/assignments",
      });

      await notifyUser(student, {
        subject: "تکلیف جدید",
        message: `تکلیف «${title}» برای شما ثبت شد. مهلت: ${dueDateFa}`,
      });
    }

    res.status(201).json(assignment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PATCH /api/assignments/:id/toggle-close
const toggleAssignmentClose = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ message: "تکلیف یافت نشد" });
    }

    if (assignment.teacher.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "اجازه ویرایش این تکلیف را ندارید" });
    }

    assignment.isClosed = !assignment.isClosed;
    await assignment.save();

    res.json({ isClosed: assignment.isClosed });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/assignments/:id/submit
const submitAssignment = async (req, res) => {
  try {
    const { textAnswer } = req.body;

    if (!textAnswer && !req.file) {
      return res.status(400).json({ message: "متن یا فایل تحویل را وارد کنید" });
    }

    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ message: "تکلیف یافت نشد" });
    }

    if (assignment.isClosed) {
      return res
        .status(403)
        .json({ message: "این تکلیف بسته شده و امکان ارسال ندارد" });
    }

    const courseDoc = await Course.findById(assignment.course);
    const isEnrolled = courseDoc?.students.some(
      (s) => s.toString() === req.user._id.toString(),
    );
    const isAllowed =
      !assignment.assignedTo ||
      assignment.assignedTo.toString() === req.user._id.toString();

    if (!isEnrolled || !isAllowed) {
      return res
        .status(403)
        .json({ message: "اجازه ارسال این تکلیف را ندارید" });
    }

    const existing = assignment.submissions.find(
      (s) => s.student.toString() === req.user._id.toString(),
    );

    const fileUrl = req.file ? `/uploads/${req.file.filename}` : existing?.fileUrl;

    if (existing) {
      existing.textAnswer = textAnswer || existing.textAnswer;
      existing.fileUrl = fileUrl;
      existing.submittedAt = new Date();
      existing.status = "submitted";
    } else {
      assignment.submissions.push({
        student: req.user._id,
        textAnswer,
        fileUrl,
      });
    }

    await assignment.save();

    await Notification.create({
      user: assignment.teacher,
      title: "ارسال تکلیف",
      message: `دانشجویی تکلیف «${assignment.title}» را ارسال کرد`,
      type: "assignment",
      link: "/teacher/assignments",
    });

    res.status(201).json({ message: "تکلیف ارسال شد" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAssignments,
  getArchivedAssignments,
  createAssignment,
  toggleAssignmentClose,
  submitAssignment,
  getAssignmentSubmissions,
};