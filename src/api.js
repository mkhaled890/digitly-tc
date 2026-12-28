import axios from "axios";

const API_BASE =
  process.env.REACT_APP_API_URL ||
  (window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : "https://digitly-tc-backend.onrender.com");

const api = axios.create({
  baseURL: `${API_BASE}/api`,
});

// Automatically attach the logged-in user's role header for RBAC routes
api.interceptors.request.use((config) => {
  const saved = localStorage.getItem("digitlyUser");
  if (saved) {
    const user = JSON.parse(saved);
    if (user?.role) {
      config.headers["x-user-role"] = user.role;
    }
  }
  return config;
});

export default api;
