// ✅ Import the reusable function from centralized apiService
import { makeAuthenticatedRequest } from './apiService';

/**
 * Fetches the main stock report data from the backend.
 * @param {object} params - The query parameters (fromDate, toDate, warehouse).
 */
export const fetchReportData = (params) => {
  return makeAuthenticatedRequest("get", "/reports/stock-report-data", params);
};

/**
 * Fetches the list of all active warehouses.
 */
export const fetchWarehouses = () => {
  // Assuming the warehouse API supports a status filter
  return makeAuthenticatedRequest("get", "/warehouses", { Status: "Active" });
};
