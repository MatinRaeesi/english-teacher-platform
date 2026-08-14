const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    submittedAt: { type: Date, default: Date.now },
    textAnswer: { type: String },
    fileUrl: { type: String },
    status: {
      type: String,
      enum: ["submitted", "graded"],
      default: "submitted",
    },
    grade: { type: Number },
    feedback: { type: String },
  },
  { _id: false }
);

const assignmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    level: { type: String, enum: ["Beginner", "Intermediate", "Advanced"] },
    isArchived: { type: Boolean, default: false },
    archivedAt: { type: Date },
    dueDate: { type: Date, required: true },
    submissions: [submissionSchema],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Assignment", assignmentSchema);
