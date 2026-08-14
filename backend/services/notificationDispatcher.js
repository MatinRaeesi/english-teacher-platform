const { sendSms } = require("./smsService");
const { sendEmail } = require("./emailService");

// هر جای دیگه‌ی پروژه که بخواد به کاربر پیام بده (نه فقط تنظیمات)
// باید از همین تابع استفاده کنه تا ترجیحات کاربر همیشه رعایت بشه.

const notifyUser = async (user, { subject, message }) => {
  const results = {};

  if (user.preferences?.smsNotifications) {
    results.sms = await sendSms(user.phone, message);
  }

  if (user.preferences?.emailNotifications) {
    results.email = await sendEmail(user.email, subject, message);
  }

  return results;
};

module.exports = { notifyUser };