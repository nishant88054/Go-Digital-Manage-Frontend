import React, { useState } from 'react';
import { FaTimes } from 'react-icons/fa';

const CreateInvoiceModal = ({ isOpen, onClose, onSubmit, orders }) => {
    const [selectedOrderId, setSelectedOrderId] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedOrderId) {
            alert("Please select an order to invoice.");
            return;
        }
        onSubmit(selectedOrderId);
    };
    
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
                <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                    <h3 className="text-xl font-bold text-gray-800">Generate New Invoice</h3>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-200"><FaTimes size={20} /></button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select an Order to Invoice</label>
                        <p className="text-xs text-gray-500 mb-2">Only Confirmed or Dispatched orders are shown.</p>
                        <select 
                            value={selectedOrderId} 
                            onChange={(e) => setSelectedOrderId(e.target.value)} 
                            className="w-full p-2 border rounded-md bg-white"
                            required
                        >
                            <option value="">-- Select an Order --</option>
                            {orders.map(order => (
                                <option key={order._id} value={order._id}>
                                    {order.OrderNo} - {order.CustomerName} (₹{order.GrandTotal.toLocaleString('en-IN')})
                                </option>
                            ))}
                        </select>
                        {orders.length === 0 && <p className="text-sm text-yellow-700 mt-2">No orders are currently available to be invoiced.</p>}
                    </div>
                    <div className="pt-4 border-t flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium bg-gray-200 rounded-lg hover:bg-gray-300">Cancel</button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700">Generate Invoice</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateInvoiceModal;