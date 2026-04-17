import React, { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import * as purchaseOrderService from '../../api/purchaseOrderService';

const PurchaseOrderDetailModal = ({ isOpen, onClose, poId }) => {
    const [details, setDetails] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (isOpen && poId) {
            const fetchDetails = async () => {
                setIsLoading(true);
                setError(null);
                setDetails(null);
                
                try {
                    console.log('Fetching PO details for ID:', poId); // Debug log
                    
                    // Validate poId before making API call
                    if (!poId || poId === 'undefined' || poId === 'null') {
                        throw new Error('Invalid Purchase Order ID provided');
                    }
                    
                    const data = await purchaseOrderService.fetchPurchaseOrderById(poId);
                    console.log('API Response:', data); // Debug log
                    
                    if (!data) {
                        throw new Error("No data received from server");
                    }
                    
                    // Process the data to ensure proper structure
                    const processedData = {
                        ...data,
                        // Handle MongoDB ObjectId format
                        _id: data._id?.$oid || data._id,
                        poId: data.poId || 'N/A',
                        supplierName: data.supplierName || data.supplierId?.SupplierName || 'N/A',
                        status: data.status || 'N/A',
                        orderDate: data.orderDate?.$date || data.orderDate,
                        expectedDeliveryDate: data.expectedDeliveryDate?.$date || data.expectedDeliveryDate,
                        createdAt: data.createdAt?.$date || data.createdAt,
                        updatedAt: data.updatedAt?.$date || data.updatedAt,
                        items: (data.items || []).map((item, index) => ({
                            ...item,
                            _id: item._id?.$oid || item._id || `item-${index}`,
                            productId: item.productId?.$oid || item.productId,
                            quantity: Number(item.quantity) || 0,
                            receivedQty: Number(item.receivedQty) || 0,
                            pendingQty: Number(item.pendingQty) || (Number(item.quantity) - Number(item.receivedQty || 0)),
                            costPrice: Number(item.costPrice) || 0,
                            total: Number(item.total) || 0
                        })),
                        subTotal: Number(data.subTotal) || 0,
                        taxAmount: Number(data.taxAmount) || 0,
                        shippingCharges: Number(data.shippingCharges) || 0,
                        grandTotal: Number(data.grandTotal) || 0
                    };
                    
                    console.log('Processed Data:', processedData); // Debug log
                    setDetails(processedData);
                    
                } catch (err) {
                    console.error("Failed to fetch PO details:", err);
                    
                    let errorMessage = 'An unexpected error occurred';
                    
                    if (err.response) {
                        // Server responded with error status
                        const status = err.response.status;
                        const serverMessage = err.response.data?.message || err.response.data?.error;
                        
                        switch (status) {
                            case 404:
                                errorMessage = `Purchase Order with ID "${poId}" not found`;
                                break;
                            case 401:
                                errorMessage = 'Authentication required. Please log in again.';
                                break;
                            case 403:
                                errorMessage = 'Access denied. You do not have permission to view this purchase order.';
                                break;
                            case 500:
                                errorMessage = 'Server error occurred. Please try again later.';
                                break;
                            default:
                                errorMessage = serverMessage || `Server error (${status}). Please try again.`;
                        }
                    } else if (err.request) {
                        // Request was made but no response received
                        errorMessage = 'Network error. Please check your internet connection and try again.';
                    } else {
                        // Error in request setup
                        errorMessage = err.message || 'Failed to load purchase order details';
                    }
                    
                    setError(errorMessage);
                } finally {
                    setIsLoading(false);
                }
            };
            
            fetchDetails();
        }
    }, [isOpen, poId]);

    // Helper function to safely format currency
    const formatCurrency = (value) => {
        const numValue = Number(value) || 0;
        return numValue.toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    // Helper function to safely format date
    const formatDate = (dateString) => {
        try {
            if (!dateString) return 'N/A';
            
            // Handle different date formats
            let date;
            if (typeof dateString === 'string') {
                date = new Date(dateString);
            } else if (dateString.$date) {
                date = new Date(dateString.$date);
            } else {
                date = new Date(dateString);
            }
            
            if (isNaN(date.getTime())) {
                return 'Invalid Date';
            }
            
            return date.toLocaleDateString('en-GB', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            });
        } catch {
            return 'Invalid Date';
        }
    };

    // Helper function to get status color
    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'completed':
                return 'bg-green-100 text-green-800';
            case 'partially received':
                return 'bg-yellow-100 text-yellow-800';
            case 'ordered':
                return 'bg-blue-100 text-blue-800';
            case 'draft':
                return 'bg-gray-100 text-gray-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    if (!isOpen) return null;

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="text-center p-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
                    <p>Loading purchase order details...</p>
                </div>
            );
        }

        if (error) {
            return (
                <div className="text-center p-8">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                        <div className="flex items-center justify-center mb-2">
                            <svg className="w-6 h-6 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            <h4 className="text-red-800 font-semibold">Error Loading Purchase Order</h4>
                        </div>
                        <p className="text-red-700 text-sm">{error}</p>
                    </div>
                    <div className="flex gap-3 justify-center">
                        <button 
                            onClick={() => window.location.reload()} 
                            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                        >
                            Reload Page
                        </button>
                        <button 
                            onClick={() => {
                                setError(null);
                                // Trigger refetch
                                if (poId) {
                                    const event = new Event('refetch');
                                    window.dispatchEvent(event);
                                }
                            }} 
                            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            );
        }

        if (!details) {
            return (
                <div className="text-center p-8">
                    <p className="text-gray-500">No purchase order details available</p>
                </div>
            );
        }

        return (
            <div className="space-y-6">
                {/* Header Information */}
                <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                            <strong className="text-gray-700">Supplier:</strong>
                            <p className="mt-1">{details.supplierName}</p>
                        </div>
                        <div>
                            <strong className="text-gray-700">Order Date:</strong>
                            <p className="mt-1">{formatDate(details.orderDate)}</p>
                        </div>
                        <div>
                            <strong className="text-gray-700">Expected Delivery:</strong>
                            <p className="mt-1">{formatDate(details.expectedDeliveryDate)}</p>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mt-4">
                        <div>
                            <strong className="text-gray-700">Status:</strong>
                            <span className={`inline-block ml-2 px-2 py-1 rounded text-xs font-medium ${getStatusColor(details.status)}`}>
                                {details.status}
                            </span>
                        </div>
                        <div>
                            <strong className="text-gray-700">PO ID:</strong>
                            <p className="mt-1 font-mono">{details.poId}</p>
                        </div>
                    </div>
                </div>
                
                {/* Items Table */}
                <div className="overflow-x-auto border rounded-lg">
                    <table className="min-w-full text-sm">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3 text-left font-semibold">Product</th>
                                <th className="p-3 text-right font-semibold">Ordered</th>
                                <th className="p-3 text-right font-semibold text-green-600">Received</th>
                                <th className="p-3 text-right font-semibold text-red-600">Pending</th>
                                <th className="p-3 text-right font-semibold">Cost Price</th>
                                <th className="p-3 text-right font-semibold">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {details.items && details.items.length > 0 ? (
                                details.items.map((item, index) => (
                                    <tr key={item._id || index} className="border-b hover:bg-gray-50">
                                        <td className="p-3">
                                            {item.productId?.ProductName || 
                             item.productId?.productName ||
                             item.productName || 
                             `Product ${index + 1}`}
                                        </td>
                                        <td className="p-3 text-right font-medium">
                                            {item.quantity}
                                        </td>
                                        <td className="p-3 text-right text-green-600 font-medium">
                                            {item.receivedQty}
                                        </td>
                                        <td className="p-3 text-right text-red-600 font-medium">
                                            {item.pendingQty}
                                        </td>
                                        <td className="p-3 text-right">
                                            ₹{formatCurrency(item.costPrice)}
                                        </td>
                                        <td className="p-3 text-right font-medium">
                                            ₹{formatCurrency(item.total)}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="p-6 text-center text-gray-500">
                                        No items found in this purchase order
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                
                {/* Footer Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t">
                    <div className="space-y-3">
                        <div>
                            <strong className="text-gray-700">Notes:</strong>
                            <p className="mt-1 text-sm bg-gray-50 p-2 rounded">{details.notes || 'No notes provided'}</p>
                        </div>
                        <div className="text-xs text-gray-500 space-y-1">
                            <p><strong>Created:</strong> {formatDate(details.createdAt)}</p>
                            <p><strong>Last Updated:</strong> {formatDate(details.updatedAt)}</p>
                        </div>
                    </div>
                    <div className="space-y-2 text-right">
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <div className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                    <span>Subtotal:</span>
                                    <span>₹{formatCurrency(details.subTotal)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Tax:</span>
                                    <span>₹{formatCurrency(details.taxAmount)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping:</span>
                                    <span>₹{formatCurrency(details.shippingCharges)}</span>
                                </div>
                                <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
                                    <span>Grand Total:</span>
                                    <span>₹{formatCurrency(details.grandTotal)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-5xl max-h-[95vh] flex flex-col">
                <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                    <h3 className="text-xl font-bold text-gray-800">
                        Purchase Order Details: {
                            details?.poId || 
                            (isLoading ? 'Loading...' : poId || 'Unknown')
                        }
                    </h3>
                    <button 
                        type="button" 
                        onClick={onClose} 
                        className="p-2 rounded-full hover:bg-gray-200 transition-colors"
                        aria-label="Close modal"
                    >
                        <FaTimes size={18} />
                    </button>
                </div>
                
                <div className="p-6 overflow-y-auto flex-1">
                    {renderContent()}
                </div>
                
                <div className="p-4 border-t flex justify-end gap-3 bg-gray-50">
                    <button 
                        type="button" 
                        onClick={onClose} 
                        className="px-6 py-2 text-sm font-medium bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PurchaseOrderDetailModal;
