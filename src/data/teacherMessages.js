export const teacherConversations = [
  {
    id: 1,
    studentName: "علی محمدی",
    lastMessage: "استاد، تکلیف واحد ۴ رو کی باید تحویل بدم؟",
    lastMessageAt: "2026-07-19 10:20",
    unread: true,
  },
  {
    id: 2,
    studentName: "زهرا کاظمی",
    lastMessage: "ممنون از فیدبکی که دادین 🙏",
    lastMessageAt: "2026-07-18 18:05",
    unread: false,
  },
  {
    id: 3,
    studentName: "امیر حسینی",
    lastMessage: "میشه فایل صوتی درسو دوباره ارسال کنید؟",
    lastMessageAt: "2026-07-17 09:40",
    unread: true,
  },
  {
    id: 4,
    studentName: "مریم صادقی",
    lastMessage: "سوالی درباره جلسه بعدی نداشتم، ممنون",
    lastMessageAt: "2026-07-15 14:12",
    unread: false,
  },
];

export const teacherMessagesByConversation = {
  1: [
    { id: 1, sender: "student", text: "سلام استاد، وقت بخیر", time: "10:15" },
    {
      id: 2,
      sender: "student",
      text: "استاد، تکلیف واحد ۴ رو کی باید تحویل بدم؟",
      time: "10:20",
    },
  ],
  2: [
    {
      id: 1,
      sender: "teacher",
      text: "کارت تو تمرین مکالمه خیلی خوب بود",
      time: "17:50",
    },
    {
      id: 2,
      sender: "student",
      text: "ممنون از فیدبکی که دادین 🙏",
      time: "18:05",
    },
  ],
  3: [
    {
      id: 1,
      sender: "student",
      text: "میشه فایل صوتی درسو دوباره ارسال کنید؟",
      time: "09:40",
    },
  ],
  4: [
    {
      id: 1,
      sender: "teacher",
      text: "جلسه بعدی چهارشنبه ساعت ۱۸ برگزار میشه",
      time: "14:00",
    },
    {
      id: 2,
      sender: "student",
      text: "سوالی درباره جلسه بعدی نداشتم، ممنون",
      time: "14:12",
    },
  ],
};