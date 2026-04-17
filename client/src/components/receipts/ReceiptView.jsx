import React, { useState } from "react";
import { downloadReceiptPDF } from "../../utils/receiptPDF";

const ReceiptView = ({ receipt }) => {
  const [isGenerating, setIsGenerating] = useState(false);

  if (!receipt) return <p className="text-gray-500">No receipt selected</p>;

  const handleDownloadPDF = async () => {
    setIsGenerating(true);
    try {
      await downloadReceiptPDF(receipt);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Enhanced Header */}
      <div className="flex justify-between items-center bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 rounded-lg">
        <h2 className="text-2xl font-bold">GRN: {receipt.grnId}</h2>
        <button
          onClick={handleDownloadPDF}
          disabled={isGenerating}
          className={`px-6 py-2 rounded-lg font-semibold transition-all ${
            isGenerating 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-white text-purple-600 hover:bg-gray-100'
          }`}
        >
          {isGenerating ? 'Generating...' : 'Download PDF'}
        </button>
      </div>

      {/* Receipt Details */}
      <div className="bg-white shadow-lg rounded-xl p-6">
        <div className="flex justify-between items-center border-b pb-3 mb-3">
          <h3 className="text-lg font-semibold">Receipt Details</h3>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
            receipt.status === 'Verified' ? 'bg-green-100 text-green-600' : 
            receipt.status === 'Pending' ? 'bg-yellow-100 text-yellow-600' : 
            'bg-gray-100 text-gray-600'
          }`}>
            {receipt.status}
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p><strong>GRN ID:</strong> {receipt.grnId}</p>
            <p><strong>Supplier:</strong> {receipt.supplierName}</p>
            <p><strong>Supplier Bill No:</strong> {receipt.supplierBillNo || 'N/A'}</p>
            <p><strong>Purchase Order:</strong> {receipt.purchaseOrderId?.poId || receipt.purchaseOrderId || 'N/A'}</p>
          </div>
          <div>
            <p><strong>Receipt Date:</strong> {new Date(receipt.receiptDate).toLocaleDateString('en-GB')}</p>
            <p><strong>Verified By:</strong> {receipt.verifiedBy || 'N/A'}</p>
            <p><strong>Warehouse:</strong> {receipt.warehouseName || 'N/A'}</p>
            <p><strong>Created At:</strong> {new Date(receipt.createdAt).toLocaleDateString('en-GB')}</p>
          </div>
        </div>
      </div>

      {/* Enhanced Items Table */}
      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="bg-purple-500 text-white p-4">
          <h3 className="text-lg font-semibold">Received Items</h3>
        </div>
        {receipt.items && receipt.items.length > 0 ? (
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3 text-left">Product Name</th>
                <th className="p-3 text-left">Product SKU</th>
                <th className="p-3 text-center">Received Quantity</th>
              </tr>
            </thead>
            <tbody>
              {receipt.items.map((item, idx) => (
                <tr key={idx} className="border-t hover:bg-gray-50">
                  <td className="p-3">{item.productId?.productName || item.productName || "Unknown Product"}</td>
                  <td className="p-3 text-gray-600">{item.sku || item.productId || "N/A"}</td>
                  <td className="p-3 text-center font-semibold">{item.receivedQty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-6 text-center text-gray-500">
            No items found in this receipt
          </div>
        )}
      </div>

      {/* Enhanced Summary */}
      <div className="bg-white shadow-lg rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-3 text-green-600">Receipt Summary</h3>
        <div className="text-right space-y-2 max-w-sm ml-auto">
          <p><strong>Total Items:</strong> {receipt.items?.length || 0}</p>
          <p><strong>Total Quantity Received:</strong> {receipt.items?.reduce((sum, item) => sum + (item.receivedQty || 0), 0) || 0}</p>
          <div className="border-t pt-2">
            <p className="text-sm text-gray-600">
              <strong>Last Updated:</strong> {new Date(receipt.updatedAt).toLocaleDateString('en-GB')} at {new Date(receipt.updatedAt).toLocaleTimeString('en-GB')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptView;
