// ✅ Import the reusable function from centralized apiService
import { makeAuthenticatedRequest } from './apiService';

/**
 * Fetches the list of units from the backend using GET with query params.
 * @param {object} params - An object containing search and filter criteria.
 * @returns {Promise<Array>} - A promise that resolves to an array of units.
 */
export const fetchUnits = async (params = {}) => {
  return makeAuthenticatedRequest("get", "/units", params);
};

/**
 * Adds a new unit.
 * @param {object} unitData - The data for the new unit (e.g., { UnitName, ShortCode }).
 * @returns {Promise<object>} - The response from the API.
 */
export const addUnit = (unitData) => {
  return makeAuthenticatedRequest("post", "/units", unitData);
};

/**
 * Edits an existing unit using the PUT method.
 * @param {string} unitId - The ShortCode of the unit to update.
 * @param {object} unitData - The data to update.
 * @returns {Promise<object>} - The response from the API.
 */
export const editUnit = async (unitId, unitData) => {
  return makeAuthenticatedRequest("put", `/units/${unitId}`, unitData);
};
