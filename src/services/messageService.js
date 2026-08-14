const API_URL = `${import.meta.env.VITE_API_URL}/messages`;

export const getConversations = async (token) => {
  const response = await fetch(API_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در دریافت گفتگوها");
  return data;
};

export const getConversationById = async (id, token) => {
  const response = await fetch(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در دریافت گفتگو");
  return data;
};

export const startConversation = async (participantId, token) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ participantId }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در ایجاد گفتگو");
  return data;
};

export const sendMessage = async (conversationId, text, token) => {
  const response = await fetch(`${API_URL}/${conversationId}/messages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ text }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "خطا در ارسال پیام");
  return data;
};