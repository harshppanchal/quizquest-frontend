import axios from "axios";

const api = axios.create({
  baseURL: " https://quizquest-backend-4d7w.onrender.com",
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.dispatchEvent( new CustomEvent("unauthorized", {detail: { reason: "expired" },}));
    }
    return Promise.reject(error);
  }
);

export default api;