import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // backend API base
  withCredentials: true, // needed if your backend uses cookies for auth
  headers: {
    "Content-Type": "application/json", // ensure JSON by default
  },
});

/* =========================
   Attach Token Automatically
========================= */
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* =========================
   Optional: Global Response Interceptor
========================= */
API.interceptors.response.use(
  (response) => response,
  (error) => {
    // Optional: handle 401 globally
    if (error.response?.status === 401) {
      localStorage.clear(); // remove token if unauthorized
      window.location.href = "/login"; // redirect to login
    }
    return Promise.reject(error);
  }
);

export default API;
