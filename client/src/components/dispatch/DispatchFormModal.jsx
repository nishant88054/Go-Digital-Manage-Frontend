import React, { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';

const DispatchFormModal = ({ isOpen, onClose, onSubmit, orders, warehouses, initialData }) => {
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [formData, setFormData] = useState({});
    const [items, setItems] = useState([]);
    const [error, setError] = useState('');

    const activeOrders = Array.isArray(orders) ? orders : (orders?.data || []);
    const activeWarehouses = Array.isArray(warehouses) ? warehouses : (warehouses?.data || []);

    useEffect(() => {
        if (isOpen) {
            setError(''); // Clear previous errors
            if (initialData) { // Editing existing dispatch
                setFormData({
                    trackingId: initialData.trackingId || '',
                    status: initialData.status || 'Shipped',
                    notes: initialData.notes || '',
                });
                setSelectedOrder(null);
                setItems([]);
            } else { // Creating new dispatch
                setFormData({
                    dispatchId: '',
                    orderId: '',
                    warehouseId: '',
                    dispatchDate: new Date().toISOString().split('T')[0],
                    transport: '',
                    trackingId: '',
                    notes: '',
                });
                setSelectedOrder(null);
                setItems([]);
            }
        }
    }, [isOpen, initialData]);

   const handleOrderChange = (e) => {
    const orderId = e.target.value;
    const order = activeOrders.find(o => o._id === orderId);
    
    setFormData(prev => ({ ...prev, orderId }));
    setSelectedOrder(order);
    setError('');

    if (order) {
        // Use the item's _id as productId (this is what your backend likely expects)
        const orderItems = order.items.map(item => {
            const productId = item.ProductId; // Use item's _id as productId
            
            if (!productId) {
                setError(`Error: Product "${item.ProductName}" in Order ${order.OrderNo} is missing an ID. Cannot create dispatch.`);
            }
            
            return {
                productId: productId, // Use item's _id
                productName: item.ProductName,
                sku: item.SKU,
                orderedQty: item.ProductQty,
                dispatchedQty: item.ProductQty,
            };
        });
        setItems(orderItems);
    } else {
        setItems([]);
    }
};

    
    const handleItemQtyChange = (index, value) => {
        const newItems = [...items];
        const qty = Number(value);
        if (qty >= 0 && qty <= newItems[index].orderedQty) {
            newItems[index].dispatchedQty = qty;
            setItems(newItems);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (error) {
            alert(error);
            return;
        }
        const payload = initialData 
            ? { trackingId: formData.trackingId, status: formData.status, notes: formData.notes }
            : { ...formData, items: items.map(({ productId, dispatchedQty }) => ({ productId, dispatchedQty })) };
        onSubmit(payload);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[95vh] flex flex-col">
                <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-lg">
                    <h3 className="text-xl font-bold text-gray-800">{initialData ? 'Update Dispatch' : 'Create New Dispatch'}</h3>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-200"><FaTimes size={20} /></button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
                    {error && <div className="p-3 bg-red-100 text-red-700 rounded-md text-sm">{error}</div>}
                    {!initialData && (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <SelectField label="Select Confirmed Order" name="orderId" value={formData.orderId} onChange={handleOrderChange} options={activeOrders.map(o => ({ value: o._id, label: `${o.OrderNo} - ${o.CustomerName}` }))} required />
                                <SelectField label="Dispatch From Warehouse" name="warehouseId" value={formData.warehouseId} onChange={handleChange} options={activeWarehouses.map(w => ({ value: w._id, label: w.Warehousename }))} required />
                            </div>
                            {items.length > 0 && (
                                <div className="border rounded-md p-4">
                                    <h4 className="font-semibold mb-2">Dispatch Items for Order: {selectedOrder?.OrderNo}</h4>
                                    <table className="w-full text-sm">
                                        <thead><tr className="border-b"><th className="text-left p-2">Product</th><th className="text-left p-2">Ordered</th><th className="text-left p-2">Dispatching Qty</th></tr></thead>
                                        <tbody>
                                            {items.map((item, index) => (
                                                <tr key={index}><td className="p-2">{item.productName} ({item.sku})</td><td className="p-2">{item.orderedQty}</td><td><input type="number" value={item.dispatchedQty} onChange={(e) => handleItemQtyChange(index, e.target.value)} className="w-24 p-1 border rounded-md" max={item.orderedQty} min="0" /></td></tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {!initialData && <InputField label="Dispatch No" name="dispatchId" value={formData.dispatchId} onChange={handleChange} required />}

                        {!initialData && <InputField label="Dispatch Date" name="dispatchDate" type="date" value={formData.dispatchDate} onChange={handleChange} required />}
                        {!initialData && <InputField label="Transport/Courier" name="transport" value={formData.transport} onChange={handleChange} />}
                        <InputField label="Tracking / LR No" name="trackingId" value={formData.trackingId} onChange={handleChange} />
                        {initialData && <SelectField label="Status" name="status" value={formData.status} onChange={handleChange} options={[{value: 'Shipped', label: 'Shipped'}, {value: 'Delivered', label: 'Delivered'}, {value: 'Cancelled', label: 'Cancelled'}]} required />}
                    </div>
                    <div><label className="block text-sm font-medium text-gray-700 mb-1">Notes</label><textarea name="notes" value={formData.notes} onChange={handleChange} rows="2" className="w-full p-2 border rounded-md"></textarea></div>
                    <div className="pt-4 border-t flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium bg-gray-200 rounded-lg hover:bg-gray-300">Cancel</button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700">{initialData ? 'Update Dispatch' : 'Create Dispatch'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const InputField = ({ label, ...props }) => (<div><label className="block text-sm font-medium text-gray-700 mb-1">{label}</label><input {...props} className="w-full p-2 border rounded-md" /></div>);
const SelectField = ({ label, options, ...props }) => (<div><label className="block text-sm font-medium text-gray-700 mb-1">{label}</label><select {...props} className="w-full p-2 border rounded-md bg-white"><option value="">-- Select --</option>{options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}</select></div>);

export default DispatchFormModal;