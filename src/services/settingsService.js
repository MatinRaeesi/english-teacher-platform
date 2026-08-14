const API_URL = `${import.meta.env.VITE_API_URL}/settings`;

export const getSettings = async () => {
  const response = await fetch(API_URL);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در دریافت تنظیمات");
  return data;
};

export const updateSettings = async (data, token) => {
  const response = await fetch(API_URL, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "خطا در ذخیره تنظیمات");
  return result;
};