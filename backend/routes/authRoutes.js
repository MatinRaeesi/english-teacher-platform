const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const {
  logoutAllDevices,
  deactivateAccount,
  registerUser,
  loginUser,
  getMe,
  changePassword,
  updatePreferences,
  updateProfile,
  suspendAccount,
  deleteAccount,
} = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe);
router.patch(
  "/profile",
  protect,
  upload.avatarUpload.single("avatar"),
  updateProfile,
);
router.patch("/change-password", protect, changePassword);
router.patch("/preferences", protect, updatePreferences);
router.post("/logout-all", protect, logoutAllDevices);
router.patch("/deactivate", protect, deactivateAccount);
router.patch("/suspend", protect, suspendAccount);
router.delete("/account", protect, deleteAccount);

module.exports = router;
