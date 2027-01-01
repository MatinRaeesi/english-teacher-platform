
import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/resources`;

const authConfig = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

const multipartConfig = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

const getResources = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

const getResourceBySlug = async (slug) => {
  const response = await axios.get(`${API_URL}/${slug}`);
  return response.data;
};

const createResource = async (formData, token) => {
  const response = await axios.post(
    API_URL,
    formData,
    multipartConfig(token)
  );

  return response.data;
};

const updateResource = async (id, formData, token) => {
  const response = await axios.patch(
    `${API_URL}/${id}`,
    formData,
    multipartConfig(token)
  );

  return response.data;
};

const deleteResource = async (id, token) => {
  const response = await axios.delete(
    `${API_URL}/${id}`,
    authConfig(token)
  );

  return response.data;
};

const uploadAudioFiles = async (id, files, token) => {
  const formData = new FormData();

  Array.from(files).forEach((file) => {
    formData.append("audioFiles", file);
  });

  const response = await axios.post(
    `${API_URL}/${id}/audio`,
    formData,
    multipartConfig(token)
  );

  return response.data;
};

const updateAudioTitle = async (id, audioId, title, token) => {
  const response = await axios.patch(
    `${API_URL}/${id}/audio/${audioId}`,
    { title },
    authConfig(token)
  );

  return response.data;
};

const deleteAudioFile = async (id, audioId, token) => {
  const response = await axios.delete(
    `${API_URL}/${id}/audio/${audioId}`,
    authConfig(token)
  );

  return response.data;
};

const replaceAudioFile = async (id, audioId, file, token) => {
  const formData = new FormData();
  formData.append("audioFile", file);

  const response = await axios.patch(
    `${API_URL}/${id}/audio/${audioId}/replace`,
    formData,
    multipartConfig(token)
  );

  return response.data;
};

export default {
  getResources,
  getResourceBySlug,
  createResource,
  updateResource,
  deleteResource,
  uploadAudioFiles,
  updateAudioTitle,
  deleteAudioFile,
  replaceAudioFile,
};
