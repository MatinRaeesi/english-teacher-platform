import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/resources`;

const getResources = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

const getResourceBySlug = async (slug) => {
  const res = await axios.get(`${API_URL}/${slug}`);
  return res.data;
};

const createResource = async (formData, token) => {
  const res = await axios.post(API_URL, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

const updateResource = async (id, formData, token) => {
  const res = await axios.patch(`${API_URL}/${id}`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

const deleteResource = async (id, token) => {
  const res = await axios.delete(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export default {
  getResources,
  getResourceBySlug,
  createResource,
  updateResource,
  deleteResource,
};