// ✅ Import the reusable function from centralized apiService
import { makeAuthenticatedRequest } from './apiService';

/**
 * Fetches the stock overview data.
 */
export const fetchStockOverview = (params) => {
  const cleanParams = { ...params };

  // Clean params to not send 'All' or empty values to the backend
  if (cleanParams.status === "All" || !cleanParams.status)
    delete cleanParams.status;
  if (cleanParams.warehouse === "All" || !cleanParams.warehouse)
    delete cleanParams.warehouse;
  if (!cleanParams.search) delete cleanParams.search;

  return makeAuthenticatedRequest("get", "/stock/overview", cleanParams);
};

/**
 * Updates the reserved stock for a specific product.
 * @param {string} productId - The ID of the product to update.
 * @param {number} quantityChange - The amount to change the reserved stock by.
 * Positive to reserve, negative to release.
 */
export const updateReservedStock = (productId, quantityChange) => {
  if (!productId) {
    console.error("Product ID is required to update reserved stock.");
    return Promise.reject(new Error("Product ID is required"));
  }
  
  const payload = { quantityChange };
  console.log(`Updating reserved stock for product ${productId} by ${quantityChange}`);
  
  return makeAuthenticatedRequest("put", `/stock/reserve/${productId}`, payload);
};
