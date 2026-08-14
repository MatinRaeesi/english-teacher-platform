const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    lessonsCount: { type: Number, default: 0 },
    schedule: { type: String },
    status: {
      type: String,
      enum: ["active", "draft"],
      default: "draft",
    },
    description: { type: String },
    image: { type: String },
    resources: [{ type: String }],
    isClosed: { type: Boolean, default: false },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Course", courseSchema);
