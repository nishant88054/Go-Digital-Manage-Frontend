// ✅ Import the reusable function from centralized apiService
import { makeAuthenticatedRequest } from './apiService';

/**
 * Fetches the list of invoices with optional filters.
 * @param {object} params - Object with search, status, fromDate, toDate.
 */
export const fetchInvoices = (params = {}) => {
  return makeAuthenticatedRequest("get", "/invoices", params);
};

/**
 * Creates a new invoice from an existing order ID.
 * @param {string} orderId - The ID of the order to invoice.
 */
export const createInvoiceFromOrder = (orderId) => {
  return makeAuthenticatedRequest("post", "/invoices", { orderId });
};

/**
 * Records a payment against a specific invoice.
 * @param {string} invoiceId - The ID of the invoice to pay against.
 * @param {number} paymentAmount - The amount being paid.
 */
export const recordPayment = (invoiceId, paymentAmount) => {
  return makeAuthenticatedRequest("post", `/invoices/${invoiceId}/payments`, {
    paymentAmount,
  });
};
