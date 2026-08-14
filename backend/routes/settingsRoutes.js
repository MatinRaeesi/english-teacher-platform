const express = require("express");
const router = express.Router();
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const { getSettings, updateSettings } = require("../controllers/settingsController");

router.get("/", getSettings);
router.patch("/", protect, authorizeRoles("admin"), updateSettings);

module.exports = router;