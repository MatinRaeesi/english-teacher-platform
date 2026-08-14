const express = require("express");
const router = express.Router();
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const { getSessions, createSession, markAttendance } = require("../controllers/sessionController");

router.get("/", protect, getSessions);
router.post("/", protect, authorizeRoles("teacher"), createSession);
router.post("/:id/attend", protect, markAttendance);

module.exports = router;