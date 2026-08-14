const express = require("express");
const router = express.Router();
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const {
  getAssignments,
  getArchivedAssignments,
  createAssignment,
  toggleAssignmentClose,
  submitAssignment,
  getAssignmentSubmissions,
} = require("../controllers/assignmentController");

router.get("/archived", protect, authorizeRoles("teacher"), getArchivedAssignments);
router.get("/:id/submissions", protect, authorizeRoles("teacher"), getAssignmentSubmissions);
router.get("/", protect, getAssignments);
router.post("/", protect, authorizeRoles("teacher"), createAssignment);
router.patch("/:id/toggle-close", protect, authorizeRoles("teacher"), toggleAssignmentClose);
router.post(
  "/:id/submit",
  protect,
  authorizeRoles("student"),
  upload.single("file"),
  submitAssignment,
);

module.exports = router;