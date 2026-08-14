const express = require("express");
const router = express.Router();
const {
  getReports,
  createReport,
  updateReportStatus,
  getPendingReportsCount,
} = require("../controllers/reportController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.get("/pending-count", protect, authorizeRoles("admin"), getPendingReportsCount);
router.get("/", protect, authorizeRoles("admin"), getReports);
router.post("/", protect, createReport);
router.patch("/:id/status", protect, authorizeRoles("admin"), updateReportStatus);

module.exports = router;