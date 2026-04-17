// ✅ Import the reusable function from centralized apiService
import { makeAuthenticatedRequest } from './apiService';

/**
 * Fetches the list of purchase orders with optional filters.
 * @param {object} params - Object with search, status, fromDate, toDate.
 */
export const fetchPurchaseOrders = (params = {}) => {
  return makeAuthenticatedRequest("get", "/purchase-orders", params);
};

/**
 * Fetches a single, detailed purchase order by its ID.
 * @param {string} id - The MongoDB _id of the purchase order.
 */
export const fetchPurchaseOrderById = (id) => {
  return makeAuthenticatedRequest("get", `/purchase-orders/${id}`);
};

/**
 * Creates a new purchase order.
 * @param {object} poData - The data for the new purchase order.
 */
export const createPurchaseOrder = (poData) => {
  return makeAuthenticatedRequest("post", "/purchase-orders", poData);
};

/**
 * Updates an existing purchase order.
 * @param {string} id - The MongoDB _id of the purchase order to update.
 * @param {object} updateData - The updated data (status, notes, etc.).
 */
export const updatePurchaseOrder = (id, updateData) => {
  return makeAuthenticatedRequest("put", `/purchase-orders/${id}`, updateData);
};
