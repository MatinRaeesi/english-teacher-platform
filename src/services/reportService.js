const API_URL = `${import.meta.env.VITE_API_URL}/reports`;

export const getReports = async (token, status) => {
  const url = status ? `${API_URL}?status=${status}` : API_URL;
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در دریافت گزارش‌ها");
  return data;
};

export const createReport = async (data, token) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "خطا در ثبت گزارش");
  return result;
};

export const updateReportStatus = async (id, status, token) => {
  const response = await fetch(`${API_URL}/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در بروزرسانی گزارش");
  return data;
};

export const getPendingReportsCount = async (token) => {
  const response = await fetch(`${API_URL}/pending-count`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در دریافت تعداد");
  return data;
};