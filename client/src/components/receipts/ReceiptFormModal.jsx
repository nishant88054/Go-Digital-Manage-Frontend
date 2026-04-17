import React, { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import * as purchaseOrderService from '../../api/purchaseOrderService';

const ReceiptFormModal = ({ isOpen, onClose, onSubmit, pendingPOs, warehouses }) => {
    const [grnId, setGrnId] = useState('');
    const [selectedPOId, setSelectedPOId] = useState('');
    const [selectedPO, setSelectedPO] = useState(null);
    const [warehouseId, setWarehouseId] = useState('');
    const [receiptDate, setReceiptDate] = useState(new Date().toISOString().split('T')[0]);
    const [supplierBillNo, setSupplierBillNo] = useState('');
    const [items, setItems] = useState([]);
    const [isLoadingPO, setIsLoadingPO] = useState(false);

    // Effect to fetch detailed PO data when a PO is selected
    useEffect(() => {
        if (!selectedPOId) {
            setSelectedPO(null);
            setItems([]);
            return;
        }

        const fetchPODetails = async () => {
            setIsLoadingPO(true);
            try {
                const poDetails = await purchaseOrderService.fetchPurchaseOrderById(selectedPOId);
                setSelectedPO(poDetails);
                // Initialize items with receivedQty set to pendingQty by default
                const initialItems = poDetails.items.map(item => ({
                    ...item,
                    receivedQty: item.pendingQty, // Default to receiving all pending items
                }));
                setItems(initialItems);
            } catch (error) {
                console.error("Failed to fetch PO details:", error);
                alert("Could not load details for the selected Purchase Order.");
            } finally {
                setIsLoadingPO(false);
            }
        };

        fetchPODetails();
    }, [selectedPOId]);

    const handleItemQtyChange = (index, value) => {
        const newItems = [...items];
        const item = newItems[index];
        const newReceivedQty = Math.max(0, Math.min(item.pendingQty, Number(value)));
        
        newItems[index] = { ...item, receivedQty: newReceivedQty };
        setItems(newItems);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const receiptData = {
            grnId,
            purchaseOrderId: selectedPOId,
            warehouseId,
            receiptDate,
            supplierBillNo,
            items: items.map(item => ({
                productId: item.productId._id,
                receivedQty: item.receivedQty,
            })),
        };
        onSubmit(receiptData);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[95vh] flex flex-col">
                <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                    <h3 className="text-xl font-bold text-gray-800">New Goods Receipt Note (GRN)</h3>
                    <button type="button" onClick={onClose} className="p-1 rounded-full hover:bg-gray-200"><FaTimes size={20} /></button>
                </div>
                
                <div className="p-6 overflow-y-auto space-y-4">
                    {/* Header */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <input value={grnId} onChange={e => setGrnId(e.target.value)} placeholder="GRN ID (e.g., GRN-2025-0002)" required className="p-2 border rounded-md" />
                        <select value={selectedPOId} onChange={e => setSelectedPOId(e.target.value)} required className="p-2 border rounded-md">
                            <option value="">-- Select Purchase Order --</option>
                            {pendingPOs.map(po => <option key={po._id} value={po._id}>{po.poId} - {po.supplierName}</option>)}
                        </select>
                         <input type="date" value={receiptDate} onChange={e => setReceiptDate(e.target.value)} required className="p-2 border rounded-md" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <select value={warehouseId} onChange={e => setWarehouseId(e.target.value)} required className="p-2 border rounded-md">
                            <option value="">-- Select Receiving Warehouse --</option>
                            {warehouses.map(wh => <option key={wh._id} value={wh._id}>{wh.Warehousename}</option>)}
                        </select>
                        <input value={supplierBillNo} onChange={e => setSupplierBillNo(e.target.value)} placeholder="Supplier Bill/Challan No." className="p-2 border rounded-md" />
                    </div>

                    {/* Items Table */}
                    {isLoadingPO && <p className="text-center p-4">Loading PO items...</p>}
                    {selectedPO && !isLoadingPO && (
                        <div className="overflow-x-auto border rounded-lg mt-4">
                            <table className="min-w-full text-sm">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="p-2 text-left">Product</th>
                                        <th className="p-2 text-right">Pending Qty</th>
                                        <th className="p-2 text-center w-40">Received Qty</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {items.map((item, index) => (
                                        <tr key={index}>
                                            <td className="p-2">{item.productId.ProductName}</td>
                                            <td className="p-2 text-right font-bold">{item.pendingQty}</td>
                                            <td className="p-2 text-center">
                                                <input 
                                                    type="number" 
                                                    value={item.receivedQty}
                                                    onChange={e => handleItemQtyChange(index, e.target.value)}
                                                    max={item.pendingQty}
                                                    min="0"
                                                    className="w-24 p-1 border rounded-md text-center"
                                                />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                <div className="p-4 border-t flex justify-end gap-3 bg-gray-50">
                    <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium bg-gray-200 rounded-lg hover:bg-gray-300">Cancel</button>
                    <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700">Confirm & Save Receipt</button>
                </div>
            </form>
        </div>
    );
};

export default ReceiptFormModal;
