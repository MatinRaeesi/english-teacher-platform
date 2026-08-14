const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const convertToWebp = async (file) => {
  if (!file) return null;

  const uploadsDir = path.dirname(file.path);
  const webpFilename = `${path.parse(file.filename).name}.webp`;
  const webpPath = path.join(uploadsDir, webpFilename);

  await sharp(file.path).webp({ quality: 82 }).toFile(webpPath);

  fs.unlink(file.path, (err) => {
    if (err) console.error("خطا در حذف فایل اصلی آپلود:", err.message);
  });

  return `/uploads/${webpFilename}`;
};

module.exports = { convertToWebp };