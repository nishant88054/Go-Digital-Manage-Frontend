import React, { useState, useEffect, useMemo } from 'react';
import { FaTimes, FaPlus, FaTrash } from 'react-icons/fa';

const PurchaseOrderFormModal = ({ isOpen, onClose, onSubmit, suppliers, products }) => {
    const [formData, setFormData] = useState({
        poId: '',
        supplierId: '',
        orderDate: new Date().toISOString().split('T')[0],
        expectedDeliveryDate: '',
        items: [{ productId: '', quantity: 1, costPrice: 0, total: 0 }],
        notes: '',
        taxAmount: 0,
        shippingCharges: 0
    });
    const [totals, setTotals] = useState({ subTotal: 0, grandTotal: 0 });
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const subTotal = formData.items.reduce((acc, item) => acc + (item.total || 0), 0);
        const grandTotal = subTotal + (parseFloat(formData.taxAmount) || 0) + (parseFloat(formData.shippingCharges) || 0);
        setTotals({ subTotal, grandTotal });
    }, [formData.items, formData.taxAmount, formData.shippingCharges]);
    
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleItemChange = (index, e) => {
        const { name, value } = e.target;
        const newItems = [...formData.items];
        const item = newItems[index];
        item[name] = value;

        if (name === 'productId' && value) {
            const product = products.find(p => p._id === value);
            item.costPrice = product ? product.CostPrice : 0;
        }

        item.total = (parseFloat(item.quantity) || 0) * (parseFloat(item.costPrice) || 0);
        newItems[index] = item;
        setFormData(prev => ({ ...prev, items: newItems }));
    };

    const addItemRow = () => {
        setFormData(prev => ({ ...prev, items: [...prev.items, { productId: '', quantity: 1, costPrice: 0, total: 0 }] }));
    };

    const removeItemRow = (index) => {
        const newItems = formData.items.filter((_, i) => i !== index);
        setFormData(prev => ({ ...prev, items: newItems }));
    };

   const handleSubmitWithStatus = async (status) => {
    setIsSubmitting(true);
    try {
        const submissionData = { ...formData, ...totals, status };
        await onSubmit(submissionData);
        window.location.reload(); // Add this line
    } catch (error) {
        console.error('Error saving purchase order:', error);
    } finally {
        setIsSubmitting(false);
    }
};

    const handleSaveDraft = (e) => {
        e.preventDefault();
        handleSubmitWithStatus('Draft');
    };

    const handleSaveOrder = (e) => {
        e.preventDefault();
        handleSubmitWithStatus('Ordered');
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[95vh] flex flex-col">
                <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                    <h3 className="text-xl font-bold text-gray-800">New Purchase Order</h3>
                    <button 
                        type="button" 
                        onClick={onClose} 
                        disabled={isSubmitting}
                        className="p-1 rounded-full hover:bg-gray-200 disabled:opacity-50"
                    >
                        <FaTimes size={20} />
                    </button>
                </div>

                <div className="p-6 overflow-y-auto space-y-4">
                    {/* Header Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <input 
                            name="poId" 
                            value={formData.poId} 
                            onChange={handleInputChange} 
                            placeholder="PO ID (e.g., PO-2025-0002)" 
                            required 
                            className="p-2 border rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500" 
                            disabled={isSubmitting}
                        />
                        <select 
                            name="supplierId" 
                            value={formData.supplierId} 
                            onChange={handleInputChange} 
                            required 
                            className="p-2 border rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                            disabled={isSubmitting}
                        >
                            <option value="">-- Select Supplier --</option>
                            {suppliers.map(s => <option key={s._id} value={s._id}>{s.SupplierName}</option>)}
                        </select>
                        <input 
                            name="orderDate" 
                            type="date" 
                            value={formData.orderDate} 
                            onChange={handleInputChange} 
                            required 
                            className="p-2 border rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500" 
                            disabled={isSubmitting}
                        />
                    </div>
                    
                    {/* Item Table */}
                    <div className="overflow-x-auto border rounded-lg">
                        <table className="min-w-full">
                            <thead className="bg-gray-100 text-sm">
                                <tr>
                                    <th className="p-2 text-left">Product</th>
                                    <th className="p-2 text-right w-24">Qty</th>
                                    <th className="p-2 text-right w-32">Cost Price</th>
                                    <th className="p-2 text-right w-32">Total</th>
                                    <th className="p-2 w-12"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {formData.items.map((item, index) => (
                                    <tr key={index}>
                                        <td>
                                            <select 
                                                name="productId" 
                                                value={item.productId} 
                                                onChange={(e) => handleItemChange(index, e)} 
                                                className="w-full p-2 border-0 rounded-md focus:ring-2 focus:ring-purple-500"
                                                disabled={isSubmitting}
                                            >
                                                <option value="">-- Select Product --</option>
                                                {products.map(p => <option key={p._id} value={p._id}>{p.ProductName} ({p.SKU})</option>)}
                                            </select>
                                        </td>
                                        <td>
                                            <input 
                                                name="quantity" 
                                                type="number" 
                                                value={item.quantity} 
                                                onChange={(e) => handleItemChange(index, e)} 
                                                className="w-full p-2 border-0 rounded-md text-right focus:ring-2 focus:ring-purple-500" 
                                                disabled={isSubmitting}
                                            />
                                        </td>
                                        <td>
                                            <input 
                                                name="costPrice" 
                                                type="number" 
                                                value={item.costPrice} 
                                                onChange={(e) => handleItemChange(index, e)} 
                                                className="w-full p-2 border-0 rounded-md text-right focus:ring-2 focus:ring-purple-500" 
                                                disabled={isSubmitting}
                                            />
                                        </td>
                                        <td>
                                            <input 
                                                readOnly 
                                                value={item.total.toFixed(2)} 
                                                className="w-full p-2 border-0 rounded-md text-right bg-gray-50" 
                                            />
                                        </td>
                                        <td>
                                            <button 
                                                type="button" 
                                                onClick={() => removeItemRow(index)} 
                                                className="text-red-500 hover:text-red-700 p-2 disabled:opacity-50" 
                                                disabled={isSubmitting}
                                            >
                                                <FaTrash />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <button 
                        type="button" 
                        onClick={addItemRow} 
                        className="text-sm flex items-center gap-2 text-purple-600 font-semibold hover:text-purple-800 disabled:opacity-50" 
                        disabled={isSubmitting}
                    >
                        <FaPlus /> Add Item
                    </button>

                    {/* Footer Totals */}
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                        <textarea 
                            name="notes" 
                            value={formData.notes} 
                            onChange={handleInputChange} 
                            placeholder="Notes..." 
                            rows="4" 
                            className="p-2 border rounded-md w-full col-span-1 focus:ring-2 focus:ring-purple-500 focus:border-purple-500" 
                            disabled={isSubmitting}
                        ></textarea>
                        <div className="space-y-2 col-span-1">
                            <div className="flex justify-between items-center">
                                <label>Subtotal</label>
                                <span>₹{totals.subTotal.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <label>Tax Amount</label>
                                <input 
                                    type="number" 
                                    name="taxAmount" 
                                    value={formData.taxAmount} 
                                    onChange={handleInputChange} 
                                    className="p-2 border rounded-md w-32 text-right focus:ring-2 focus:ring-purple-500 focus:border-purple-500" 
                                    disabled={isSubmitting}
                                />
                            </div>
                            <div className="flex justify-between items-center">
                                <label>Shipping</label>
                                <input 
                                    type="number" 
                                    name="shippingCharges" 
                                    value={formData.shippingCharges} 
                                    onChange={handleInputChange} 
                                    className="p-2 border rounded-md w-32 text-right focus:ring-2 focus:ring-purple-500 focus:border-purple-500" 
                                    disabled={isSubmitting}
                                />
                            </div>
                            <div className="flex justify-between items-center font-bold text-lg border-t pt-2">
                                <label>Grand Total</label>
                                <span>₹{totals.grandTotal.toLocaleString('en-IN')}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-4 border-t flex justify-end gap-3 bg-gray-50">
                    <button 
                        type="button" 
                        onClick={onClose} 
                        disabled={isSubmitting}
                        className="px-4 py-2 text-sm font-medium bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50"
                    >
                        Cancel
                    </button>
                    <button 
                        type="button" 
                        onClick={handleSaveDraft}
                        disabled={isSubmitting}
                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-yellow-100 border border-yellow-300 rounded-lg hover:bg-yellow-200 disabled:opacity-50"
                    >
                        {isSubmitting ? 'Saving...' : 'Save Draft'}
                    </button>
                    <button 
                        type="button" 
                        onClick={handleSaveOrder}
                        disabled={isSubmitting}
                        className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 disabled:opacity-50"
                    >
                        {isSubmitting ? 'Saving...' : 'Save Order'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PurchaseOrderFormModal;
