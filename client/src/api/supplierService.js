// ✅ Import the reusable function from centralized apiService
import { makeAuthenticatedRequest } from './apiService';

/**
 * Fetches the list of suppliers with optional query parameters.
 * @param {object} params - Object with search and city filters.
 */
export const fetchSuppliers = (params = {}) => {
  return makeAuthenticatedRequest("get", "/suppliers", params);
};

/**
 * Adds a new supplier.
 * @param {object} supplierData - The data for the new supplier.
 */
export const addSupplier = (supplierData) => {
  return makeAuthenticatedRequest("post", "/suppliers", supplierData);
};

/**
 * Updates an existing supplier by their ID.
 * @param {string} id - The MongoDB _id of the supplier.
 * @param {object} supplierData - The data to update.
 */
export const updateSupplier = (id, supplierData) => {
  return makeAuthenticatedRequest("put", `/suppliers/${id}`, supplierData);
};

/**
 * Deactivates a supplier by setting their status.
 * @param {string} id - The MongoDB _id of the supplier.
 */
export const deactivateSupplier = (id) => {
  return makeAuthenticatedRequest("put", `/suppliers/${id}`, {
    Status: "Deactive",
  });
};
