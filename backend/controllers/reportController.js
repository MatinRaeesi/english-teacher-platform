const Report = require("../models/Report");

// GET /api/reports  (فقط ادمین) — لیست با فیلتر اختیاری status
exports.getReports = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const reports = await Report.find(filter)
      .populate("reporter", "fullName email role")
      .populate("reviewedBy", "fullName")
      .sort({ createdAt: -1 });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: "خطا در دریافت گزارش‌ها" });
  }
};

// POST /api/reports  (هر کاربر لاگین‌شده)
exports.createReport = async (req, res) => {
  try {
    const { targetType, targetId, reason, description } = req.body;
    const report = await Report.create({
      reporter: req.user._id,
      targetType,
      targetId,
      reason,
      description,
    });
    res.status(201).json(report);
  } catch (err) {
    res.status(500).json({ message: "خطا در ثبت گزارش" });
  }
};

// PATCH /api/reports/:id/status  (فقط ادمین)
exports.updateReportStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!["pending", "reviewed", "resolved"].includes(status)) {
      return res.status(400).json({ message: "وضعیت نامعتبر است" });
    }
    const report = await Report.findByIdAndUpdate(
      req.params.id,
      { status, reviewedBy: req.user._id, reviewedAt: new Date() },
      { new: true }
    );
    if (!report) return res.status(404).json({ message: "گزارش یافت نشد" });
    res.json(report);
  } catch (err) {
    res.status(500).json({ message: "خطا در بروزرسانی گزارش" });
  }
};

// GET /api/reports/pending-count  (فقط ادمین)
exports.getPendingReportsCount = async (req, res) => {
  try {
    const count = await Report.countDocuments({ status: "pending" });
    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: "خطا در دریافت تعداد" });
  }
};
