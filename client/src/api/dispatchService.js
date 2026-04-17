// ✅ Import the reusable function from centralized apiService
import { makeAuthenticatedRequest } from './apiService';

/**
 * Fetches the list of dispatches with optional filters.
 * @param {object} params - Object with search, status, fromDate, toDate.
 */
export const fetchDispatches = (params = {}) => {
  return makeAuthenticatedRequest("get", "/dispatches", params);
};

/**
 * Creates a new dispatch.
 * @param {object} dispatchData - The data for the new dispatch.
 */
export const createDispatch = (dispatchData) => {
  return makeAuthenticatedRequest("post", "/dispatches", dispatchData);
};

/**
 * Updates an existing dispatch by its ID.
 * @param {string} id - The MongoDB _id of the dispatch.
 * @param {object} dispatchData - The data to update.
 */
export const updateDispatch = (id, dispatchData) => {
  return makeAuthenticatedRequest("put", `/dispatches/${id}`, dispatchData);
};
