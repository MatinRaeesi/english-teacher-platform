const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const getAdminDashboard = async (token) => {
  const res = await fetch(`${API_URL}/admin/dashboard`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || "خطا در دریافت اطلاعات داشبورد");
  }

  return res.json();
};