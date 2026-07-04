// services/api.js
// Creates a central Axios instance so we don't repeat the base URL everywhere.

import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // our backend URL
});

// This runs before every request is sent.
// It attaches the JWT token (if we have one) so protected routes work.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
