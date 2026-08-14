const API_URL = `${import.meta.env.VITE_API_URL}/auth`;

export const registerUser = async (userData) => {
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در ثبت‌نام");
  return data;
};

export const loginUser = async (credentials) => {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در ورود");
  return data;
};

export const getMe = async (token) => {
  const response = await fetch(`${API_URL}/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در دریافت اطلاعات کاربر");
  return data;
};

export const updateProfile = async (formData, token) => {
  const response = await fetch(`${API_URL}/profile`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در بروزرسانی پروفایل");
  return data;
};

export const changePassword = async (passwords, token) => {
  const response = await fetch(`${API_URL}/change-password`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(passwords),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در تغییر رمز عبور");
  return data;
};

export const updatePreferences = async (preferences, token) => {
  const response = await fetch(`${API_URL}/preferences`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(preferences),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در بروزرسانی تنظیمات");
  return data;
};

export const logoutAllDevices = async (token) => {
  const response = await fetch(`${API_URL}/logout-all`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در خروج از دستگاه‌ها");
  return data;
};

export const deactivateAccount = async (password, token) => {
  const response = await fetch(`${API_URL}/deactivate`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ password }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در غیرفعال‌سازی حساب");
  return data;
};

export const suspendAccount = async (token) => {
  const response = await fetch(`${API_URL}/suspend`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در تعلیق حساب");
  return data;
};

export const deleteAccount = async (password, token) => {
  const response = await fetch(`${API_URL}/account`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ password }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در حذف حساب");
  return data;
};