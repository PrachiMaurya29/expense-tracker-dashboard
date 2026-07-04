// services/authService.js
// Handles all API calls related to authentication.

import api from "./api";

// Register a new user
export const registerUser = async (name, email, password) => {
  const response = await api.post("/auth/register", { name, email, password });
  return response.data;
};

// Login an existing user
export const loginUser = async (email, password) => {
  const response = await api.post("/auth/login", { email, password });
  return response.data;
};
