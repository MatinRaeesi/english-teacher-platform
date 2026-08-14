const FileUpload = require("../models/FileUpload");
const Course = require("../models/Course");
const Notification = require("../models/Notification");
const path = require("path");
const { notifyUser } = require("../services/notificationDispatcher");

const formatSize = (bytes) => {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const detectCategory = (mimetype) => {
  if (mimetype.startsWith("audio/")) return "audio";
  if (mimetype.startsWith("video/")) return "video";
  if (mimetype.startsWith("image/")) return "image";
  if (mimetype === "text/plain") return "text";
  if (
    [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/vnd.ms-powerpoint",
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ].includes(mimetype)
  )
    return "document";
  return "other";
};

// POST /api/files
const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      res.status(400);
      throw new Error("فایلی ارسال نشده است");
    }

    const { course, assignedTo } = req.body;

    const fileDoc = await FileUpload.create({
      name: req.file.originalname,
      type: req.file.mimetype.split("/")[1] || "file",
      category: detectCategory(req.file.mimetype),
      size: formatSize(req.file.size),
      url: `/uploads/${req.file.filename}`,
      uploadedBy: req.user._id,
      course: course || undefined,
      assignedTo: assignedTo || null,
    });

    if (course) {
      const courseDoc = await Course.findById(course).populate(
        "students",
        "fullName email preferences"
      );

      if (courseDoc) {
        const targets = assignedTo
          ? courseDoc.students.filter((s) => s._id.toString() === assignedTo)
          : courseDoc.students;

        for (const student of targets) {
          await Notification.create({
            user: student._id,
            title: "فایل جدید",
            message: `فایل «${fileDoc.name}» برای شما آپلود شد`,
            type: "course",
            link: "/student/files",
          });

          await notifyUser(student, {
            subject: "فایل جدید",
            message: `فایل «${fileDoc.name}» برای شما آپلود شد`,
          });
        }
      }
    }

    res.status(201).json(fileDoc);
  } catch (error) {
    res.status(res.statusCode === 200 ? 500 : res.statusCode).json({
      message: error.message,
    });
  }
};

// GET /api/files
const getFiles = async (req, res) => {
  try {
    let filter = {};

    if (req.user.role === "teacher") {
      filter = { uploadedBy: req.user._id };
    } else if (req.user.role === "student") {
      const courses = await Course.find({ students: req.user._id }).select("_id");
      const courseIds = courses.map((c) => c._id);
      filter = {
        course: { $in: courseIds },
        $or: [{ assignedTo: null }, { assignedTo: req.user._id }],
      };
    }

    const files = await FileUpload.find(filter)
      .populate("uploadedBy", "fullName")
      .populate("course", "title level")
      .populate("assignedTo", "fullName")
      .sort({ createdAt: -1 });

    res.json(files);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/files/:id
const deleteFile = async (req, res) => {
  try {
    const file = await FileUpload.findById(req.params.id);
    if (!file) {
      res.status(404);
      throw new Error("فایل یافت نشد");
    }

    if (
      req.user.role !== "admin" &&
      file.uploadedBy.toString() !== req.user._id.toString()
    ) {
      res.status(403);
      throw new Error("اجازه حذف این فایل را ندارید");
    }

    await file.deleteOne();
    res.json({ message: "فایل حذف شد" });
  } catch (error) {
    res.status(res.statusCode === 200 ? 500 : res.statusCode).json({
      message: error.message,
    });
  }
};

// GET /api/files/:id/download
const downloadFile = async (req, res) => {
  try {
    const file = await FileUpload.findById(req.params.id);
    if (!file) {
      return res.status(404).json({ message: "فایل یافت نشد" });
    }

    const filePath = path.join(__dirname, "..", file.url);

    res.download(filePath, file.name, (err) => {
      if (err && !res.headersSent) {
        res.status(404).json({ message: "فایل روی سرور یافت نشد" });
      }
    });
  } catch (error) {
    res.status(500).json({ message: "خطا در دانلود فایل" });
  }
};

module.exports = { uploadFile, getFiles, deleteFile, downloadFile };