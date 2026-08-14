const API_URL = `${import.meta.env.VITE_API_URL}/sessions`;

export const getSessions = async (token) => {
  const response = await fetch(API_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در دریافت برنامه کلاس‌ها");
  return data;
};

export const createSession = async (data, token) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "خطا در ایجاد کلاس");
  return result;
};

export const markAttendance = async (sessionId, token) => {
  const response = await fetch(`${API_URL}/${sessionId}/attend`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در ثبت حضور");
  return data;
};