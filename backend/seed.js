const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const User = require("./models/User");

dotenv.config();
connectDB();

const seedUsers = async () => {
  try {
    const hashedAdminPass = await bcrypt.hash("RN_AdminT", 10);
    const hashedTeacherPass = await bcrypt.hash("Teacher_RN", 10);

    await User.findOneAndUpdate(
      { email: "admin@example.com" },
      {
        fullName: "ادمین اصلی",
        email: "admin@RNAdmin.com",
        password: hashedAdminPass,
        role: "admin",
      },
      { upsert: true, new: true }
    );

    await User.findOneAndUpdate(
      { email: "teacher@example.com" },
      {
        fullName: "استاد",
        email: "teacher@RNT.com",
        password: hashedTeacherPass,
        role: "teacher",
      },
      { upsert: true, new: true }
    );

    console.log("✅ ادمین و استاد با موفقیت ساخته شدن");
    process.exit();
  } catch (error) {
    console.error("خطا:", error.message);
    process.exit(1);
  }
};

seedUsers();