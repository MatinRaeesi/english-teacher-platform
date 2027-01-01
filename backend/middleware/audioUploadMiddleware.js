const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

const tempDir = path.join(__dirname, "..", "uploads", "audio-temp");

fs.mkdirSync(tempDir, { recursive: true });

const allowedMimeTypes = [
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/x-wav",
  "audio/wave",
  "audio/mp4",
  "audio/aac",
  "audio/ogg",
  "audio/flac",
  "audio/webm",
  "video/mp4",
  "application/octet-stream",
];

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, tempDir);
  },

  filename: (req, file, cb) => {
    cb(null, `${crypto.randomUUID()}${path.extname(file.originalname)}`);
  },
});

const audioUpload = multer({
  storage,

  limits: {
    fileSize: 100 * 1024 * 1024,
    files: 10,
  },

  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();

    const allowedExtensions = [
      ".mp3",
      ".wav",
      ".m4a",
      ".aac",
      ".ogg",
      ".flac",
      ".webm",
      ".mp4",
    ];

    if (
      !allowedMimeTypes.includes(file.mimetype) ||
      !allowedExtensions.includes(ext)
    ) {
      return cb(new Error(`فرمت فایل ${file.originalname} پشتیبانی نمی‌شود`));
    }

    cb(null, true);
  },
});

module.exports = audioUpload;