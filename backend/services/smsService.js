// این فایل فعلاً فقط شبیه‌سازی ارسال می‌کنه (console.log).
// وقتی حساب sms.ir آماده شد، فقط کافیه بدنه‌ی sendSms
// با فراخوانی واقعی API آن‌ها جایگزین بشه — بقیه‌ی پروژه
// نیازی به تغییر نداره چون همه از همین یک تابع استفاده می‌کنن.

const sendSms = async (phone, message) => {
  if (!phone) return { success: false, reason: "شماره موبایل موجود نیست" };

  // TODO: جایگزینی با فراخوانی واقعی sms.ir، مثلاً:
  // const response = await fetch("https://api.sms.ir/v1/send/verify", {
  //   method: "POST",
  //   headers: { "x-api-key": process.env.SMSIR_API_KEY, "Content-Type": "application/json" },
  //   body: JSON.stringify({ mobile: phone, ... }),
  // });

  console.log(`[SMS شبیه‌سازی‌شده] به ${phone}: ${message}`);
  return { success: true, simulated: true };
};

module.exports = { sendSms };