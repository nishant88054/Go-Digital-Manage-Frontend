// ✅ Import the reusable function from centralized apiService
import { makeAuthenticatedRequest } from './apiService';

/**
 * Fetches the list of products from the backend using GET with query params.
 * @param {object} params - An object containing search and filter criteria.
 * @returns {Promise<Array>} - A promise that resolves to an array of products.
 */
export const fetchProducts = async (params = {}) => {
  return makeAuthenticatedRequest("get", "/products", params);
};

/**
 * Adds a new product.
 * @param {object} productData - The data for the new product.
 * @returns {Promise<object>} - The response from the API.
 */
export const addProduct = (productData) => {
  return makeAuthenticatedRequest("post", "/products", productData);
};

/**
 * Edits an existing product using the PUT method.
 * @param {string} productId - The SKU of the product to update.
 * @param {object} productData - The data to update.
 * @returns {Promise<object>} - The response from the API.
 */
export const editProduct = async (productId, productData) => {
  return makeAuthenticatedRequest("put", `/products/${productId}`, productData);
};
