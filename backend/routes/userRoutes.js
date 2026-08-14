const express = require("express");
const router = express.Router();
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const { createStudentByTeacher } = require("../controllers/userController");
const {
  getUsers,
  getUserById,
  updateUserStatus,
  getMyStudents,
} = require("../controllers/userController");

router.get("/my-students", protect, authorizeRoles("teacher"), getMyStudents);
router.post("/students", protect, authorizeRoles("teacher"), createStudentByTeacher);

router.get("/", protect, getUsers);
router.get("/:id", protect, getUserById);
router.patch("/:id/status", protect, authorizeRoles("admin"), updateUserStatus);

module.exports = router;