const API_URL = `${import.meta.env.VITE_API_URL}/notifications`;

export const getNotifications = async (token) => {
  const response = await fetch(API_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در دریافت اعلان‌ها");
  return data;
};

export const markAsRead = async (id, token) => {
  const response = await fetch(`${API_URL}/${id}/read`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در علامت‌گذاری اعلان");
  return data;
};

export const markAllAsRead = async (token) => {
  const response = await fetch(`${API_URL}/read-all`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در علامت‌گذاری اعلان‌ها");
  return data;
};