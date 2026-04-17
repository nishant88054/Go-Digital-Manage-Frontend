import React, { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';

const RecordPaymentModal = ({ isOpen, onClose, onSubmit, invoice }) => {
    const [amount, setAmount] = useState('');

    useEffect(() => {
        if (invoice) {
            // Default the payment amount to the full amount due
            setAmount(invoice.amountDue || '');
        }
    }, [invoice]);
    
    const handleSubmit = (e) => {
        e.preventDefault();
        if (amount <= 0) {
            alert("Payment amount must be greater than zero.");
            return;
        }
        onSubmit(invoice._id, amount);
    };

    if (!isOpen || !invoice) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
                <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                    <h3 className="text-xl font-bold text-gray-800">Record Payment</h3>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-200"><FaTimes size={20} /></button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="text-sm">
                        <p>Invoice ID: <span className="font-semibold">{invoice.invoiceId}</span></p>
                        <p>Customer: <span className="font-semibold">{invoice.customerName}</span></p>
                        <p>Amount Due: <span className="font-semibold text-red-600">₹{invoice.amountDue.toLocaleString('en-IN')}</span></p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Payment Amount</label>
                        <input 
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="w-full p-2 border rounded-md"
                            placeholder="Enter amount"
                            step="0.01"
                            min="0.01"
                            max={invoice.amountDue}
                            required
                        />
                    </div>
                    <div className="pt-4 border-t flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium bg-gray-200 rounded-lg hover:bg-gray-300">Cancel</button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700">Confirm Payment</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RecordPaymentModal;