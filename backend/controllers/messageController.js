const Conversation = require("../models/Conversation");
const { createNotification } = require("./notificationController");

const getConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: req.user._id,
    })
      .populate("participants", "fullName role avatarUrl")
      .sort({ updatedAt: -1 });

    res.json(conversations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getConversationById = async (req, res) => {
  try {
    const conversation = await Conversation.findById(req.params.id).populate(
      "participants",
      "fullName role avatarUrl"
    );

    if (!conversation) {
      res.status(404);
      throw new Error("گفتگو یافت نشد");
    }

    const isParticipant = conversation.participants.some(
      (p) => p._id.toString() === req.user._id.toString()
    );
    if (!isParticipant) {
      res.status(403);
      throw new Error("دسترسی به این گفتگو ندارید");
    }

    res.json(conversation);
  } catch (error) {
    res.status(res.statusCode === 200 ? 500 : res.statusCode).json({
      message: error.message,
    });
  }
};

const startConversation = async (req, res) => {
  try {
    const { participantId } = req.body;

    let conversation = await Conversation.findOne({
      participants: { $all: [req.user._id, participantId], $size: 2 },
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [req.user._id, participantId],
        messages: [],
      });
    }

    res.status(201).json(conversation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const sendMessage = async (req, res) => {
  try {
    const { text } = req.body;
    const conversation = await Conversation.findById(req.params.id);

    if (!conversation) {
      res.status(404);
      throw new Error("گفتگو یافت نشد");
    }

    const isParticipant = conversation.participants.some(
      (p) => p.toString() === req.user._id.toString()
    );
    if (!isParticipant) {
      res.status(403);
      throw new Error("دسترسی به این گفتگو ندارید");
    }

    conversation.messages.push({ sender: req.user._id, text });
    await conversation.save();

    const recipientId = conversation.participants.find(
      (p) => p.toString() !== req.user._id.toString()
    );
    await createNotification({
      userId: recipientId,
      title: "پیام جدید",
      message: text.slice(0, 60),
      type: "message",
      link: "/messages",
    });

    res.status(201).json(conversation);
  } catch (error) {
    res.status(res.statusCode === 200 ? 500 : res.statusCode).json({
      message: error.message,
    });
  }
};

module.exports = {
  getConversations,
  getConversationById,
  startConversation,
  sendMessage,
};