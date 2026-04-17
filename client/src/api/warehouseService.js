// ✅ Import the reusable function from centralized apiService
import { makeAuthenticatedRequest } from './apiService';

/**
 * Fetches the list of warehouses from the backend using GET with query params.
 * @param {object} params - An object containing search and filter criteria.
 * @returns {Promise<Array>} - A promise that resolves to an array of warehouses.
 */
export const fetchWarehouses = async (params = {}) => {
  return makeAuthenticatedRequest("get", "/warehouses", params);
};

/**
 * Adds a new warehouse.
 * @param {object} warehouseData - The data for the new warehouse.
 * @returns {Promise<object>} - The response from the API.
 */
export const addWarehouse = (warehouseData) => {
  return makeAuthenticatedRequest("post", "/warehouses", warehouseData);
};

/**
 * Edits an existing warehouse using the PUT method.
 * @param {string} warehouseCode - The Warehouseshortcode of the warehouse to update.
 * @param {object} warehouseData - The data to update.
 * @returns {Promise<object>} - The response from the API.
 */
export const editWarehouse = async (warehouseCode, warehouseData) => {
  return makeAuthenticatedRequest("put", `/warehouses/${warehouseCode}`, warehouseData);
};
