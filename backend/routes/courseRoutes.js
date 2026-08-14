const express = require("express");
const router = express.Router();
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const {
  getCourses,
  getCourseById,
  createCourse,
  updateCourseStatus,
  enrollStudent,
  getCoursePerformance,
} = require("../controllers/courseController");

router.get("/performance", protect, authorizeRoles("admin"), getCoursePerformance);
router.get("/", protect, getCourses);
router.get("/:id", protect, getCourseById);
router.post("/", protect, authorizeRoles("teacher", "admin"), upload.single("image"), createCourse);
router.patch("/:id/status", protect, authorizeRoles("teacher", "admin"), updateCourseStatus);
router.post("/:id/enroll", protect, authorizeRoles("admin"), enrollStudent);

module.exports = router;