import React, { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';

const PurchaseOrderEditModal = ({ isOpen, onClose, onSubmit, purchaseOrder }) => {
    const [formData, setFormData] = useState({
        status: '',
        notes: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const statusOptions = [
        { value: 'Draft', label: 'Draft' },
        { value: 'Ordered', label: 'Ordered' },
        { value: 'Cancelled', label: 'Cancelled' },
    ];

    useEffect(() => {
        if (purchaseOrder && isOpen) {
            setFormData({
                status: purchaseOrder.status || '',
                notes: purchaseOrder.notes || ''
            });
        }
    }, [purchaseOrder, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

 const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
        // Only send changed fields
        const updateData = {};
        if (formData.status !== purchaseOrder?.status) {
            updateData.status = formData.status;
        }
        if (formData.notes !== (purchaseOrder?.notes || '')) {
            updateData.notes = formData.notes;
        }

        // Only submit if there are changes
        if (Object.keys(updateData).length > 0) {
            await onSubmit(updateData);
            window.location.reload(); // Add this line
        } else {
            onClose();
        }
    } catch (error) {
        console.error('Error updating purchase order:', error);
    } finally {
        setIsSubmitting(false);
    }
};

    const handleClose = () => {
        setFormData({ status: '', notes: '' });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl w-full max-w-md flex flex-col">
                {/* Header */}
                <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                    <h3 className="text-xl font-bold text-gray-800">
                        Edit Purchase Order - {purchaseOrder?.poId}
                    </h3>
                    <button
                        type="button"
                        onClick={handleClose}
                        disabled={isSubmitting}
                        className="p-1 rounded-full hover:bg-gray-200"
                    >
                        <FaTimes size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                    {/* Current PO Info */}
                    <div className="bg-gray-50 p-4 rounded-lg border">
                        <h4 className="text-sm font-semibold text-gray-700 mb-2">Purchase Order Details</h4>
                        <div className="space-y-1 text-sm text-gray-600">
                            <p><strong>Current Status:</strong> <span className="text-blue-600">{purchaseOrder?.status}</span></p>
                            <p><strong>Supplier:</strong> {purchaseOrder?.supplierName}</p>
                            <p><strong>Order Date:</strong> {purchaseOrder?.orderDate ? new Date(purchaseOrder.orderDate).toLocaleDateString('en-GB') : 'N/A'}</p>
                            <p><strong>Total Amount:</strong> <span className="text-green-600 font-semibold">₹{purchaseOrder?.grandTotal?.toLocaleString('en-IN')}</span></p>
                        </div>
                    </div>

                    {/* Status Selection */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Update Status *
                        </label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            required
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white"
                        >
                            {statusOptions.map(option => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Notes */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Notes
                        </label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            rows={4}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-none"
                            placeholder="Add any notes or comments about this status change..."
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t flex justify-end gap-3 bg-gray-50">
                    <button
                        type="button"
                        onClick={handleClose}
                        disabled={isSubmitting}
                        className="px-4 py-2 text-sm font-medium bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? 'Updating...' : 'Update Purchase Order'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PurchaseOrderEditModal;
