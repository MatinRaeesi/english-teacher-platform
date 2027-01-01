const mongoose = require("mongoose");

const audioFileSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    filename: { type: String, required: true },
    url: { type: String, required: true },
    mimeType: { type: String, default: "audio/mpeg" },
    format: { type: String, default: "mp3" },
    size: { type: Number, default: 0 },
    uploadedAt: { type: Date, default: Date.now },
  },
  { _id: true },
);

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    titleEn: { type: String, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    image: { type: String },
    shortDescription: { type: String, required: true, trim: true },
    shortDescriptionEn: { type: String, trim: true },
    bookDescription: { type: String, trim: true },
    bookDescriptionEn: { type: String, trim: true },
    teachingMethod: { type: String, trim: true },
    teachingMethodEn: { type: String, trim: true },

    audioFiles: {
      type: [audioFileSchema],
      default: [],
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Resource", resourceSchema);
