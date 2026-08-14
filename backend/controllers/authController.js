const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const Course = require("../models/Course");

const generateToken = (id, version = 0) => {
  return jwt.sign({ id, version }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

const registerUser = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400);
      throw new Error("کاربری با این ایمیل قبلاً ثبت‌نام کرده است");
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role: "student",
    });

    res.status(201).json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      avatarUrl: user.avatarUrl,
      token: generateToken(user._id, user.tokenVersion),
    });
  } catch (error) {
    res.status(res.statusCode === 200 ? 500 : res.statusCode).json({
      message: error.message,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      res.status(401);
      throw new Error("ایمیل یا رمز عبور اشتباه است");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(401);
      throw new Error("ایمیل یا رمز عبور اشتباه است");
    }

    if (user.status === "suspended") {
      if (user.suspendedUntil && user.suspendedUntil <= new Date()) {
        user.status = "active";
        user.suspendedUntil = null;
        await user.save();
      } else {
        res.status(403);
        const remaining = user.suspendedUntil
          ? Math.ceil((user.suspendedUntil - new Date()) / (1000 * 60 * 60 * 24))
          : null;
        throw new Error(
          remaining
            ? `حساب شما تا ${remaining} روز دیگر تعلیق است`
            : "حساب کاربری شما مسدود شده است"
        );
      }
    }

    if (user.isDeactivated) {
      res.status(403);
      throw new Error("حساب کاربری شما غیرفعال شده است — برای فعال‌سازی مجدد با پشتیبانی تماس بگیرید");
    }

    res.json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      avatarUrl: user.avatarUrl,
      token: generateToken(user._id, user.tokenVersion),
    });
  } catch (error) {
    res.status(res.statusCode === 200 ? 500 : res.statusCode).json({
      message: error.message,
    });
  }
};

const getMe = async (req, res) => {
  res.json(req.user);
};

// PATCH /api/auth/profile
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "کاربر یافت نشد" });
    }

    const { fullName, phone, bio, level, specialty } = req.body;

    if (fullName) user.fullName = fullName;
    if (phone !== undefined) user.phone = phone;
    if (bio !== undefined) user.bio = bio;
    if (level) user.level = level;
    if (specialty !== undefined) user.specialty = specialty;

    if (req.file) {
      const uploadDir = path.join(__dirname, "..", "uploads");
      const filename = `avatar-${Date.now()}-${Math.round(Math.random() * 1e9)}.webp`;
      const filePath = path.join(uploadDir, filename);

      await sharp(req.file.buffer)
        .resize(400, 400, { fit: "cover" })
        .webp({ quality: 82 })
        .toFile(filePath);

      if (user.avatarUrl) {
        const oldPath = path.join(__dirname, "..", user.avatarUrl.replace(/^\//, ""));
        fs.unlink(oldPath, () => {});
      }

      user.avatarUrl = `/uploads/${filename}`;
    }

    await user.save();

    const { password, ...userWithoutPassword } = user.toObject();
    res.json(userWithoutPassword);
  } catch (error) {
    console.error("خطای updateProfile:", error);
    res.status(500).json({ message: "خطا در بروزرسانی پروفایل" });
  }
};

// PATCH /api/auth/change-password
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "رمز عبور فعلی و جدید الزامی است" });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ message: "رمز عبور جدید باید حداقل ۶ کاراکتر باشد" });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "کاربر یافت نشد" });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "رمز عبور فعلی صحیح نیست" });
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.json({ message: "رمز عبور با موفقیت تغییر کرد" });
  } catch (error) {
    console.error("خطای changePassword:", error);
    res.status(500).json({ message: "خطا در تغییر رمز عبور" });
  }
};

// PATCH /api/auth/preferences
const updatePreferences = async (req, res) => {
  try {
    const { emailNotifications, smsNotifications, newsletter } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "کاربر یافت نشد" });
    }

    if (emailNotifications !== undefined) user.preferences.emailNotifications = emailNotifications;
    if (smsNotifications !== undefined) user.preferences.smsNotifications = smsNotifications;
    if (newsletter !== undefined) user.preferences.newsletter = newsletter;

    await user.save();

    res.json({ preferences: user.preferences });
  } catch (error) {
    console.error("خطای updatePreferences:", error);
    res.status(500).json({ message: "خطا در بروزرسانی تنظیمات" });
  }
};

// POST /api/auth/logout-all
const logoutAllDevices = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "کاربر یافت نشد" });
    }

    user.tokenVersion = (user.tokenVersion || 0) + 1;
    await user.save();

    const newToken = generateToken(user._id, user.tokenVersion);

    res.json({
      message: "از تمام دستگاه‌های دیگر خارج شدید",
      token: newToken,
    });
  } catch (error) {
    console.error("خطای logoutAllDevices:", error);
    res.status(500).json({ message: "خطا در خروج از دستگاه‌ها" });
  }
};

// PATCH /api/auth/deactivate
const deactivateAccount = async (req, res) => {
  try {
    const { password } = req.body;
    if (!password) {
      return res.status(400).json({ message: "برای غیرفعال‌سازی، رمز عبور را وارد کنید" });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "کاربر یافت نشد" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "رمز عبور صحیح نیست" });
    }

    user.isDeactivated = true;
    user.tokenVersion = (user.tokenVersion || 0) + 1;
    await user.save();

    res.json({ message: "حساب شما غیرفعال شد" });
  } catch (error) {
    console.error("خطای deactivateAccount:", error);
    res.status(500).json({ message: "خطا در غیرفعال‌سازی حساب" });
  }
};

// PATCH /api/auth/suspend
const suspendAccount = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "کاربر یافت نشد" });
    }

    const suspendedUntil = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000);
    user.status = "suspended";
    user.suspendedUntil = suspendedUntil;
    user.tokenVersion = (user.tokenVersion || 0) + 1;
    await user.save();

    res.json({ message: "حساب شما به مدت ۵ روز تعلیق شد", suspendedUntil });
  } catch (error) {
    console.error("خطای suspendAccount:", error);
    res.status(500).json({ message: "خطا در تعلیق حساب" });
  }
};

// DELETE /api/auth/account
const deleteAccount = async (req, res) => {
  try {
    const { password } = req.body;
    if (!password) {
      return res.status(400).json({ message: "برای حذف حساب، رمز عبور را وارد کنید" });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "کاربر یافت نشد" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "رمز عبور صحیح نیست" });
    }

    // حذف عضویت کاربر از تمام دوره‌ها
    await Course.updateMany(
      { students: user._id },
      { $pull: { students: user._id } }
    );

    // پیام‌ها و submissions تکالیف طبق تصمیم پروژه دست‌نخورده می‌مونن
    // TODO: حذف فایل‌های آپلودشده‌ی کاربر — نیاز به دیدن مدل File برای تکمیل این بخش

    if (user.avatarUrl) {
      const oldPath = path.join(__dirname, "..", user.avatarUrl.replace(/^\//, ""));
      fs.unlink(oldPath, () => {});
    }

    await user.deleteOne();

    res.json({ message: "حساب شما به‌طور دائم حذف شد" });
  } catch (error) {
    console.error("خطای deleteAccount:", error);
    res.status(500).json({ message: "خطا در حذف حساب" });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getMe,
  updateProfile,
  changePassword,
  updatePreferences,
  logoutAllDevices,
  deactivateAccount,
  suspendAccount,
  deleteAccount,
};