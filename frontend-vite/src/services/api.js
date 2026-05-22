import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

export const registerUser = (data) =>
  API.post("/auth/register", data).then(res => res.data);

export const loginUser = (data) =>
  API.post("/auth/login", data).then(res => res.data);

export const uploadResume = async (file, userId, onProgress) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await API.post(
    `/api/resume/upload/${userId}`,
    formData,
    {
      onUploadProgress: (progressEvent) => {
        const percent = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onProgress(percent);
      },
    }
  );

  return res.data;
};


export const generateRecommendation = (userId) =>
  API.get(`/recommendation/${userId}`).then(res => res.data);
