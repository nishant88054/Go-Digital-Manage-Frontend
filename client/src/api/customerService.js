// ✅ Import the reusable function from centralized apiService
import { makeAuthenticatedRequest } from './apiService';

/**
 * Fetches the list of customers from the backend.
 */
export const fetchCustomers = async (params = {}) => {
  return makeAuthenticatedRequest("get", "/customers", params);
};

/**
 * Fetches a single customer by their ID.
 */
export const fetchCustomerById = async (customerId) => {
  return makeAuthenticatedRequest("get", `/customers/${customerId}`);
};

/**
 * Adds a new customer.
 */
export const addCustomer = (customerData) => {
  return makeAuthenticatedRequest("post", "/customers", customerData);
};

/**
 * Edits an existing customer.
 */
export const editCustomer = async (customerId, customerData) => {
  return makeAuthenticatedRequest("put", `/customers/${customerId}`, customerData);
};
