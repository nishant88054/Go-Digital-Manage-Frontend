// ✅ Import the reusable function from centralized apiService
import { makeAuthenticatedRequest } from './apiService';

/**
 * Fetches the list of receipts (GRNs) with optional filters.
 * @param {object} params - Object with search and warehouse filters.
 */
export const fetchReceipts = (params = {}) => {
  return makeAuthenticatedRequest("get", "/receipts", params);
};

/**
 * Creates a new receipt (GRN).
 * @param {object} receiptData - The data for the new receipt.
 */
export const createReceipt = (receiptData) => {
  return makeAuthenticatedRequest("post", "/receipts", receiptData);
};
