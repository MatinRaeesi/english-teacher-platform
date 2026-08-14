const express = require("express");
const router = express.Router();
const { getDashboard } = require("../controllers/adminController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.get("/dashboard", protect, authorizeRoles("admin"), getDashboard);

module.exports = router;