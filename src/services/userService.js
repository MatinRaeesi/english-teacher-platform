const API_URL = `${import.meta.env.VITE_API_URL}/users`;

export const getUsers = async (token, role) => {
  const url = role ? `${API_URL}?role=${role}` : API_URL;
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در دریافت کاربران");
  return data;
};

export const updateUserStatus = async (id, token) => {
  const response = await fetch(`${API_URL}/${id}/status`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در تغییر وضعیت");
  return data;
};

export const getMyStudents = async (token) => {
  const response = await fetch(`${API_URL}/my-students`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در دریافت دانشجویان");
  return data;
};

export const createStudent = async (data, token) => {
  const response = await fetch(`${API_URL}/students`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "خطا در ایجاد دانشجو");
  return result;
};

