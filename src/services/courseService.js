const API_URL = `${import.meta.env.VITE_API_URL}/courses`;

export const getCourses = async (token, status) => {
  const url = status ? `${API_URL}?status=${status}` : API_URL;
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در دریافت دوره‌ها");
  return data;
};

export const createCourse = async (courseData, token) => {
  const formData = new FormData();
  formData.append("title", courseData.title);
  formData.append("level", courseData.level);
  formData.append("lessonsCount", courseData.lessonsCount);
  formData.append("schedule", courseData.schedule);
  formData.append("description", courseData.description);
  formData.append("resources", JSON.stringify(courseData.resources || []));
  if (courseData.image) formData.append("image", courseData.image);

  const response = await fetch(API_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در ایجاد دوره");
  return data;
};
export const updateCourseStatus = async (id, token) => {
  const response = await fetch(`${API_URL}/${id}/status`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در تغییر وضعیت دوره");
  return data;
};

export const getCoursePerformance = async (token) => {
  const response = await fetch(`${API_URL}/performance`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در دریافت عملکرد دوره‌ها");
  return data;
};