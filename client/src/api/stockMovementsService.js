// ✅ Import the reusable function from centralized apiService
import { makeAuthenticatedRequest } from './apiService';

/**
 * Creates a new stock movement record.
 * @param {Object} stockMovementData - The stock movement data
 * @returns {Promise} API response data
 */
export const createStockMovement = (stockMovementData) => {
  // Validate required fields
  const requiredFields = ['productId', 'warehouseId', 'transactionType', 'referenceId', 'date'];
  const missingFields = requiredFields.filter(field => !stockMovementData[field]);
  
  if (missingFields.length > 0) {
    const errorMessage = `Missing required fields: ${missingFields.join(', ')}`;
    console.error(errorMessage);
    return Promise.reject(new Error(errorMessage));
  }

  // Validate that either quantityIn or quantityOut is provided
  if (!stockMovementData.quantityIn && !stockMovementData.quantityOut) {
    const errorMessage = "Either quantityIn or quantityOut must be greater than 0";
    console.error(errorMessage);
    return Promise.reject(new Error(errorMessage));
  }

  // Prepare the payload with default values
  const payload = {
    productId: stockMovementData.productId,
    warehouseId: stockMovementData.warehouseId,
    transactionType: stockMovementData.transactionType,
    referenceId: stockMovementData.referenceId,
    date: stockMovementData.date,
    quantityIn: stockMovementData.quantityIn || 0,
    quantityOut: stockMovementData.quantityOut || 0,
    remarks: stockMovementData.remarks || ""
  };

  console.log('Creating stock movement with payload:', payload);

  return makeAuthenticatedRequest('post', '/stock-movements', payload);
};
