const API_URL = `${import.meta.env.VITE_API_URL}/assignments`;

export const getAssignments = async (token) => {
  const response = await fetch(API_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در دریافت تکالیف");
  return data;
};

export const createAssignment = async (data, token) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "خطا در ایجاد تکلیف");
  return result;
};

export const getArchivedAssignments = async (token, search) => {
  const url = search ? `${API_URL}/archived?search=${encodeURIComponent(search)}` : `${API_URL}/archived`;
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در دریافت تکالیف بایگانی‌شده");
  return data;
};

export const toggleAssignmentClose = async (id, token) => {
  const response = await fetch(`${API_URL}/${id}/toggle-close`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در تغییر وضعیت تکلیف");
  return data;
};

export const submitAssignment = async (id, { textAnswer, file }, token) => {
  const formData = new FormData();
  if (textAnswer) formData.append("textAnswer", textAnswer);
  if (file) formData.append("file", file);

  const response = await fetch(`${API_URL}/${id}/submit`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در ارسال تکلیف");
  return data;
};

export const getAssignmentSubmissions = async (id, token) => {
  const response = await fetch(`${API_URL}/${id}/submissions`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در دریافت ارسال‌ها");
  return data;
};