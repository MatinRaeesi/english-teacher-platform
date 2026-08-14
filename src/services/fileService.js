const API_URL = `${import.meta.env.VITE_API_URL}/files`;

export const uploadFile = async (file, token, { course, assignedTo } = {}) => {
  const formData = new FormData();
  formData.append("file", file);
  if (course) formData.append("course", course);
  if (assignedTo) formData.append("assignedTo", assignedTo);

  const response = await fetch(API_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در آپلود فایل");
  return data;
};

export const getFiles = async (token) => {
  const response = await fetch(API_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در دریافت فایل‌ها");
  return data;
};

export const deleteFile = async (id, token) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در حذف فایل");
  return data;
};

export const downloadFile = async (id, token, filename) => {
  const response = await fetch(`${API_URL}/${id}/download`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || "خطا در دانلود فایل");
  }

  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(url);
};