const cron = require("node-cron");
const path = require("path");
const fs = require("fs");
const Assignment = require("../models/Assignment");

const cleanupExpiredSubmissions = async () => {
  const oneWeekAfterDue = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const assignments = await Assignment.find({
    dueDate: { $lt: oneWeekAfterDue },
    "submissions.0": { $exists: true },
  });

  for (const assignment of assignments) {
    for (const submission of assignment.submissions) {
      if (submission.fileUrl) {
        const filePath = path.join(
          __dirname,
          "..",
          submission.fileUrl.replace(/^\//, "")
        );
        fs.unlink(filePath, () => {});
      }
    }
    assignment.submissions = [];
    await assignment.save();
  }
};

const startCleanupJob = () => {
  // هر روز ساعت ۳ بامداد اجرا می‌شود
  cron.schedule("0 3 * * *", cleanupExpiredSubmissions);
};

module.exports = { startCleanupJob, cleanupExpiredSubmissions };