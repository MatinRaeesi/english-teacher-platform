const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    titleEn: { type: String, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    image: { type: String },
    shortDescription: { type: String, required: true, trim: true },
    shortDescriptionEn: { type: String, trim: true },
    bookDescription: { type: String, trim: true },
    bookDescriptionEn: { type: String, trim: true },
    teachingMethod: { type: String, trim: true },
    teachingMethodEn: { type: String, trim: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resource", resourceSchema);