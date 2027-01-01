const express = require("express");
const router = express.Router();

const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const audioUpload = require("../middleware/audioUploadMiddleware");

const {
  getResources,
  getResourceBySlug,
  createResource,
  updateResource,
  deleteResource,
} = require("../controllers/resourceController");

const {
  uploadAudioFiles,
  updateAudioTitle,
  replaceAudioFile,
  deleteAudioFile,
} = require("../controllers/resourceAudioController");

router.get("/", getResources);
router.get("/:slug", getResourceBySlug);

router.post(
  "/",
  protect,
  authorizeRoles("teacher", "admin"),
  upload.single("image"),
  createResource,
);

router.patch(
  "/:id",
  protect,
  authorizeRoles("teacher", "admin"),
  upload.single("image"),
  updateResource,
);

router.post(
  "/:id/audio",
  protect,
  authorizeRoles("teacher", "admin"),
  audioUpload.array("audioFiles", 10),
  uploadAudioFiles,
);

router.patch(
  "/:id/audio/:audioId",
  protect,
  authorizeRoles("teacher", "admin"),
  updateAudioTitle,
);

router.delete(
  "/:id/audio/:audioId",
  protect,
  authorizeRoles("teacher", "admin"),
  deleteAudioFile,
);

router.patch(
  "/:id/audio/:audioId/replace",
  protect,
  authorizeRoles("teacher", "admin"),
  audioUpload.single("audioFile"),
  replaceAudioFile
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("teacher", "admin"),
  deleteResource,
);

module.exports = router;
