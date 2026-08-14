// محاسبه‌ی گرید ماه شمسی فقط با Intl داخلی — بدون نیاز به پکیج خارجی

const getJalaliParts = (date) => {
  const parts = new Intl.DateTimeFormat("en-US-u-ca-persian", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(date);
  const obj = {};
  parts.forEach((p) => {
    if (p.type !== "literal") obj[p.type] = parseInt(p.value, 10);
  });
  return { year: obj.year, month: obj.month, day: obj.day };
};

const addDays = (date, days) => {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
};

const getMonthFirstDay = (date) => {
  const { day } = getJalaliParts(date);
  return addDays(date, -(day - 1));
};

const getMonthLength = (firstDay) => {
  const { month } = getJalaliParts(firstDay);
  let length = 1;
  let cursor = addDays(firstDay, 1);
  while (getJalaliParts(cursor).month === month) {
    length += 1;
    cursor = addDays(cursor, 1);
  }
  return length;
};

export const getJalaliMonthName = (date) =>
  new Intl.DateTimeFormat("fa-IR-u-ca-persian", { month: "long" }).format(date);

export const buildJalaliMonthGrid = (baseDate) => {
  const firstDay = getMonthFirstDay(baseDate);
  const { year, month } = getJalaliParts(firstDay);
  const monthLength = getMonthLength(firstDay);

  const startWeekday = (firstDay.getDay() + 1) % 7; // ۰ = شنبه

  const cells = [];
  for (let i = 0; i < startWeekday; i += 1) cells.push(null);
  for (let d = 0; d < monthLength; d += 1) cells.push(addDays(firstDay, d));
  while (cells.length % 7 !== 0) cells.push(null);

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  return {
    year,
    month,
    monthName: getJalaliMonthName(firstDay),
    weeks,
    firstDay,
    monthLength,
  };
};

export const getPrevMonthBase = (firstDay) => addDays(firstDay, -1);
export const getNextMonthBase = (firstDay, monthLength) =>
  addDays(firstDay, monthLength);

export const isSameJalaliDay = (a, b) => {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
};