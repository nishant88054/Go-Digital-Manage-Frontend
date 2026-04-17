// ✅ Import the reusable function from centralized apiService
import { makeAuthenticatedRequest } from './apiService';

/**
 * Fetches the list of users from the backend using GET with query params.
 * @param {object} params - An object containing search and filter criteria.
 * @returns {Promise<Array>} - A promise that resolves to an array of users.
 */
export const fetchUsers = async (params = {}) => {
  return makeAuthenticatedRequest("get", "/auth/users", params);
};

/**
 * Adds a new user.
 * @param {object} userData - The data for the new user.
 * @returns {Promise<object>} - The response from the API.
 */
export const addUser = (userData) => {
  // Note: Using /api/auth/signup endpoint for user creation
  return makeAuthenticatedRequest("post", "/auth/signup", userData);
};

/**
 * Edits an existing user using the PUT method.
 * @param {string} userId - The UserId of the user to update (e.g., "nishant").
 * @param {object} userData - The data to update.
 * @returns {Promise<object>} - The response from the API.
 */
export const editUser = async (userId, userData) => {
  return makeAuthenticatedRequest("put", `/auth/user/${userId}`, userData);
};
