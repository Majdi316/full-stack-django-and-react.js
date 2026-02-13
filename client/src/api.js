import axios from "axios";

const backendURL = import.meta.env.VITE_BACKEND_URL;

if (!backendURL) {
  console.error("VITE_BACKEND_URL is not defined in .env file");
}

const api = axios.create({
  baseURL: `${backendURL}api/`,
});

// Request Interceptor – attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Response Interceptor – handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Auto logout if token expired or invalid
      localStorage.removeItem("token");
      localStorage.removeItem("username");

      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;