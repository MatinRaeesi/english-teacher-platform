// مشابه smsService — فعلاً شبیه‌سازی‌شده، بعداً با nodemailer یا سرویس واقعی جایگزین می‌شه.

const sendEmail = async (email, subject, message) => {
  if (!email) return { success: false, reason: "ایمیل موجود نیست" };

  // TODO: جایگزینی با nodemailer یا سرویس ایمیل واقعی

  console.log(`[ایمیل شبیه‌سازی‌شده] به ${email} — ${subject}: ${message}`);
  return { success: true, simulated: true };
};

module.exports = { sendEmail };