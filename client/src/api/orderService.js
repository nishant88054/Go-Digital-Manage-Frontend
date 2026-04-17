// ✅ Import the reusable function from centralized apiService
import { makeAuthenticatedRequest } from './apiService';

/**
 * Fetches the list of orders from the backend with query params.
 */
export const fetchOrders = async (params = {}) => {
  return makeAuthenticatedRequest("get", "/orders", params);
};

/**
 * Fetches a single order by its ID.
 */
export const fetchOrderById = async (orderId) => {
  return makeAuthenticatedRequest("get", `/orders/${orderId}`);
};

/**
 * Adds a new order.
 */
export const addOrder = (orderData) => {
  return makeAuthenticatedRequest("post", "/orders", orderData);
};

/**
 * Edits an existing order.
 */
export const editOrder = async (orderId, orderData) => {
  return makeAuthenticatedRequest("put", `/orders/${orderId}`, orderData);
};
