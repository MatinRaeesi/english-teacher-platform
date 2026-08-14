const User = require("../models/User");
const Course = require("../models/Course");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const getUsers = async (req, res) => {
  try {
    const filter = {};
    if (req.query.role) filter.role = req.query.role;

    const users = await User.find(filter).select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) {
      res.status(404);
      throw new Error("کاربر یافت نشد");
    }
    res.json(user);
  } catch (error) {
    res.status(res.statusCode === 200 ? 500 : res.statusCode).json({
      message: error.message,
    });
  }
};

const updateUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404);
      throw new Error("کاربر یافت نشد");
    }

    user.status = user.status === "active" ? "suspended" : "active";
    await user.save();

    res.json(user);
  } catch (error) {
    res.status(res.statusCode === 200 ? 500 : res.statusCode).json({
      message: error.message,
    });
  }
};

// GET /api/users/my-students
const getMyStudents = async (req, res) => {
  try {
    const courses = await Course.find({ teacher: req.user._id }).select("students");

    const studentIds = [
      ...new Set(courses.flatMap((c) => c.students.map((id) => id.toString()))),
    ];

    const students = await User.find({ _id: { $in: studentIds } })
      .select("-password")
      .sort({ createdAt: -1 });

    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



const generateRandomPassword = () => {
  return crypto.randomBytes(6).toString("base64").replace(/[^a-zA-Z0-9]/g, "").slice(0, 8);
};

// POST /api/users/students  (فقط استاد)
const createStudentByTeacher = async (req, res) => {
  try {
    const { fullName, email, courseIds } = req.body;

    if (!fullName || !email) {
      return res.status(400).json({ message: "نام و ایمیل الزامی است" });
    }

    if (!Array.isArray(courseIds) || courseIds.length === 0) {
      return res.status(400).json({ message: "حداقل یک دوره باید انتخاب شود" });
    }

    if (courseIds.length > 3) {
      return res.status(400).json({ message: "حداکثر ۳ دوره قابل انتخاب است" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "کاربری با این ایمیل قبلاً ثبت‌نام کرده است" });
    }

    const courses = await Course.find({
      _id: { $in: courseIds },
      teacher: req.user._id,
    });

    if (courses.length !== courseIds.length) {
      return res.status(403).json({ message: "دسترسی به یک یا چند دوره‌ی انتخابی مجاز نیست" });
    }

    const generatedPassword = generateRandomPassword();
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(generatedPassword, salt);

    const student = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role: "student",
    });

    await Course.updateMany(
      { _id: { $in: courseIds } },
      { $addToSet: { students: student._id } }
    );

    res.status(201).json({
      _id: student._id,
      fullName: student.fullName,
      email: student.email,
      generatedPassword,
      enrolledCourses: courses.map((c) => c.title),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getUsers, getUserById, updateUserStatus, getMyStudents, createStudentByTeacher };
