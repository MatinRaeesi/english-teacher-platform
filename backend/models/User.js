const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["student", "teacher", "admin"],
      default: "student",
    },
    status: {
      type: String,
      enum: ["active", "suspended"],
      default: "active",
    },
    phone: { type: String },
    specialty: { type: String },
    level: { type: String, enum: ["Beginner", "Intermediate", "Advanced"] },
    bio: { type: String },
    avatarUrl: { type: String },
    tokenVersion: { type: Number, default: 0 },
    isDeactivated: { type: Boolean, default: false },
    suspendedUntil: { type: Date, default: null },
    preferences: {
      emailNotifications: { type: Boolean, default: true },
      smsNotifications: { type: Boolean, default: true },
      newsletter: { type: Boolean, default: false },
    },
    studyHours: { type: Number, default: 0 },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);
