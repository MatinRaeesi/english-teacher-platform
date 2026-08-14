const Notification = require("../models/Notification");

const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) {
      res.status(404);
      throw new Error("اعلان یافت نشد");
    }

    if (notification.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("دسترسی ندارید");
    }

    notification.isRead = true;
    await notification.save();

    res.json(notification);
  } catch (error) {
    res.status(res.statusCode === 200 ? 500 : res.statusCode).json({
      message: error.message,
    });
  }
};

const markAllAsRead = async (req, res) => {
  try {
    await Notification.updateMany({ user: req.user._id, isRead: false }, { isRead: true });
    res.json({ message: "همه اعلان‌ها خوانده شدند" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createNotification = async ({ userId, title, message, type, link }) => {
  return Notification.create({ user: userId, title, message, type, link });
};

module.exports = {
  getNotifications,
  markAsRead,
  markAllAsRead,
  createNotification,
};