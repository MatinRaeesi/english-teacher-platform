const express = require("express");
const router = express.Router();
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const {
  getResources,
  getResourceBySlug,
  createResource,
  updateResource,
  deleteResource,
} = require("../controllers/resourceController");

router.get("/", getResources);
router.get("/:slug", getResourceBySlug);
router.post("/", protect, authorizeRoles("teacher", "admin"), upload.single("image"), createResource);
router.patch("/:id", protect, authorizeRoles("teacher", "admin"), upload.single("image"), updateResource);
router.delete("/:id", protect, authorizeRoles("teacher", "admin"), deleteResource);

module.exports = router;