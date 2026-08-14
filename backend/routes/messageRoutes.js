const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  getConversations,
  getConversationById,
  startConversation,
  sendMessage,
} = require("../controllers/messageController");

router.get("/", protect, getConversations);
router.get("/:id", protect, getConversationById);
router.post("/", protect, startConversation);
router.post("/:id/messages", protect, sendMessage);

module.exports = router;