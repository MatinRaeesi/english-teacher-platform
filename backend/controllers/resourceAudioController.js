
const Resource = require("../models/Resource");
const path = require("path");
const fs = require("fs");
const { spawn } = require("child_process");
const crypto = require("crypto");

const ffmpegPath = "/usr/bin/ffmpeg";
const audioDir = path.join(__dirname, "..", "uploads", "audio");

fs.mkdirSync(audioDir, { recursive: true });

const deleteFile = (filePath) => {
  if (filePath && fs.existsSync(filePath)) {
    try {
      fs.unlinkSync(filePath);
    } catch (error) {
      console.error("File deletion error:", error.message);
    }
  }
};

const checkResourcePermission = async (req, res) => {
  const resource = await Resource.findById(req.params.id);

  if (!resource) {
    res.status(404).json({ message: "منبع آموزشی پیدا نشد" });
    return null;
  }

  if (
    req.user.role === "teacher" &&
    String(resource.createdBy) !== String(req.user._id)
  ) {
    res.status(403).json({
      message: "اجازه مدیریت این منبع را ندارید",
    });
    return null;
  }

  return resource;
};

const convertToMp3 = (inputPath, outputPath) => {
  return new Promise((resolve, reject) => {
    const process = spawn(ffmpegPath, [
      "-y",
      "-i",
      inputPath,
      "-vn",
      "-codec:a",
      "libmp3lame",
      "-b:a",
      "96k",
      "-ar",
      "44100",
      outputPath,
    ]);

    let errorOutput = "";

    process.stderr.on("data", (data) => {
      errorOutput += data.toString();
    });

    process.on("error", reject);

    process.on("close", (code) => {
      if (code === 0 && fs.existsSync(outputPath)) {
        resolve();
      } else {
        reject(
          new Error(errorOutput || "تبدیل فایل صوتی ناموفق بود")
        );
      }
    });
  });
};

// POST /api/resources/:id/audio
const uploadAudioFiles = async (req, res) => {
  const uploadedFiles = req.files || [];
  const createdFiles = [];

  try {
    const resource = await checkResourcePermission(req, res);

    if (!resource) {
      uploadedFiles.forEach((file) => deleteFile(file.path));
      return;
    }

    if (!uploadedFiles.length) {
      return res.status(400).json({
        message: "فایلی انتخاب نشده است",
      });
    }

    for (const file of uploadedFiles) {
      const filename = `${crypto.randomUUID()}.mp3`;
      const outputPath = path.join(audioDir, filename);

      try {
        await convertToMp3(file.path, outputPath);

        const stats = fs.statSync(outputPath);

        resource.audioFiles.push({
          title: path.basename(
            file.originalname,
            path.extname(file.originalname)
          ),
          filename,
          url: `/uploads/audio/${filename}`,
          mimeType: "audio/mpeg",
          format: "mp3",
          size: stats.size,
        });

        createdFiles.push(outputPath);
      } finally {
        deleteFile(file.path);
      }
    }

    await resource.save();

    return res.status(201).json({
      message: "فایل‌های صوتی با موفقیت آپلود شدند",
      audioFiles: resource.audioFiles,
    });
  } catch (error) {
    uploadedFiles.forEach((file) => deleteFile(file.path));
    createdFiles.forEach((filePath) => deleteFile(filePath));

    return res.status(500).json({
      message: "خطا در آپلود یا تبدیل فایل صوتی",
      error: error.message,
    });
  }
};

// PATCH /api/resources/:id/audio/:audioId
const updateAudioTitle = async (req, res) => {
  try {
    const resource = await checkResourcePermission(req, res);
    if (!resource) return;

    const audio = resource.audioFiles.id(req.params.audioId);

    if (!audio) {
      return res.status(404).json({
        message: "فایل صوتی پیدا نشد",
      });
    }

    const title = String(req.body.title || "").trim();

    if (!title) {
      return res.status(400).json({
        message: "عنوان فایل الزامی است",
      });
    }

    audio.title = title;

    await resource.save();

    return res.json({
      message: "عنوان فایل تغییر کرد",
      audioFiles: resource.audioFiles,
    });
  } catch (error) {
    return res.status(500).json({
      message: "خطا در تغییر عنوان فایل",
      error: error.message,
    });
  }
};

// PATCH /api/resources/:id/audio/:audioId/replace
const replaceAudioFile = async (req, res) => {
  let newOutputPath = null;

  try {
    const resource = await checkResourcePermission(req, res);

    if (!resource) {
      if (req.file) deleteFile(req.file.path);
      return;
    }

    const audio = resource.audioFiles.id(req.params.audioId);

    if (!audio) {
      if (req.file) deleteFile(req.file.path);

      return res.status(404).json({
        message: "فایل صوتی پیدا نشد",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "فایل جدید انتخاب نشده است",
      });
    }

    const oldFilename = path.basename(audio.filename || "");
    const oldFilePath = oldFilename
      ? path.join(audioDir, oldFilename)
      : null;

    const newFilename = `${crypto.randomUUID()}.mp3`;
    newOutputPath = path.join(audioDir, newFilename);

    await convertToMp3(req.file.path, newOutputPath);

    const stats = fs.statSync(newOutputPath);

    // عنوان قبلی حفظ می‌شود.
    audio.filename = newFilename;
    audio.url = `/uploads/audio/${newFilename}`;
    audio.mimeType = "audio/mpeg";
    audio.format = "mp3";
    audio.size = stats.size;
    audio.uploadedAt = new Date();

    await resource.save();

    // فقط بعد از ذخیره موفق اطلاعات جدید، فایل قبلی حذف می‌شود.
    if (oldFilePath && oldFilePath !== newOutputPath) {
      deleteFile(oldFilePath);
    }

    return res.json({
      message: "فایل صوتی با موفقیت جایگزین شد",
      audioFiles: resource.audioFiles,
    });
  } catch (error) {
    if (newOutputPath) {
      deleteFile(newOutputPath);
    }

    return res.status(500).json({
      message: "خطا در جایگزینی فایل صوتی",
      error: error.message,
    });
  } finally {
    if (req.file) {
      deleteFile(req.file.path);
    }
  }
};

// DELETE /api/resources/:id/audio/:audioId
const deleteAudioFile = async (req, res) => {
  try {
    const resource = await checkResourcePermission(req, res);
    if (!resource) return;

    const audio = resource.audioFiles.id(req.params.audioId);

    if (!audio) {
      return res.status(404).json({
        message: "فایل صوتی پیدا نشد",
      });
    }

    const filename = path.basename(audio.filename || "");
    const filePath = filename
      ? path.join(audioDir, filename)
      : null;

    audio.deleteOne();

    await resource.save();

    if (filePath) {
      deleteFile(filePath);
    }

    return res.json({
      message: "فایل صوتی حذف شد",
      audioFiles: resource.audioFiles,
    });
  } catch (error) {
    return res.status(500).json({
      message: "خطا در حذف فایل صوتی",
      error: error.message,
    });
  }
};

module.exports = {
  uploadAudioFiles,
  updateAudioTitle,
  replaceAudioFile,
  deleteAudioFile,
};
