// services/dashboardService.js
// Handles the API call for dashboard summary data.

import api from "./api";

export const getDashboardSummary = async () => {
  const response = await api.get("/dashboard/summary");
  return response.data;
};
