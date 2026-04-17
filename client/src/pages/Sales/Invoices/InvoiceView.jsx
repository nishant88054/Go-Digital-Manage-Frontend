import React, { useState } from "react";
import { downloadInvoicePDF } from "../../../utils/InvoicePDF";

const InvoiceView = ({ invoice }) => {
  const [isGenerating, setIsGenerating] = useState(false);

  if (!invoice) return <p className="text-gray-500">No invoice selected</p>;

  const handleDownloadPDF = async () => {
    setIsGenerating(true);
    try {
      await downloadInvoicePDF(invoice);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Enhanced Header */}
      <div className="flex justify-between items-center bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 rounded-lg">
        <h2 className="text-2xl font-bold">Invoice: {invoice.invoiceId}</h2>
        <button
          onClick={handleDownloadPDF}
          disabled={isGenerating}
          className={`px-6 py-2 rounded-lg font-semibold transition-all ${
            isGenerating
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-white text-purple-600 hover:bg-gray-100"
          }`}
        >
          {isGenerating ? "Generating..." : "Download PDF"}
        </button>
      </div>

      {/* Your existing content with minor styling improvements */}
      <div className="bg-white shadow-lg rounded-xl p-6">
        <div className="flex justify-between items-center border-b pb-3 mb-3">
          <h3 className="text-lg font-semibold">Invoice Details</h3>
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              invoice.status === "Paid"
                ? "bg-green-100 text-green-600"
                : "bg-red-100 text-red-600"
            }`}
          >
            {invoice.status}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p>
              <strong>Customer:</strong> {invoice.customerName}
            </p>
            <p>
              <strong>Billing Address:</strong> {invoice.billingAddress}
            </p>
            <p>
              <strong>Order No:</strong> {invoice.orderNo}
            </p>
          </div>
          <div>
            <p>
              <strong>Invoice Date:</strong>{" "}
              {new Date(invoice.invoiceDate).toLocaleDateString()}
            </p>
            <p>
              <strong>Due Date:</strong>{" "}
              {new Date(invoice.dueDate).toLocaleDateString()}
            </p>
            <p>
              <strong>Payment Terms:</strong> {invoice.paymentTerms}
            </p>
          </div>
        </div>
      </div>

      {/* Enhanced Items Table - FIXED */}
      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="bg-purple-500 text-white p-4">
          <h3 className="text-lg font-semibold">Items</h3>
        </div>
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">Item</th>
              <th className="p-3 text-center">Quantity</th>
              <th className="p-3 text-right">Rate</th>
              <th className="p-3 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items?.map((item, idx) => (
              <tr key={idx} className="border-t hover:bg-gray-50">
                <td className="p-3">{item.productName || "Unnamed Item"}</td>
                <td className="p-3 text-center">{item.quantity}</td>
                <td className="p-3 text-right">
                  ₹{(item.rate || 0).toFixed(2)}
                </td>
                <td className="p-3 text-right">
                  ₹{(item.amount || 0).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Enhanced Totals */}
      <div className="bg-white shadow-lg rounded-xl p-6">
        <div className="text-right space-y-2 max-w-sm ml-auto">
          <p>
            <strong>Subtotal:</strong> ₹{(invoice.subTotal || 0).toFixed(2)}
          </p>
          <p>
            <strong>Tax:</strong> ₹{(invoice.taxAmount || 0).toFixed(2)}
          </p>
          <div className="border-t pt-2">
            <p className="text-lg font-bold text-purple-600">
              <strong>Grand Total:</strong> ₹
              {(invoice.grandTotal || 0).toFixed(2)}
            </p>
          </div>
          <p>
            <strong>Amount Paid:</strong> ₹
            {(invoice.amountPaid || 0).toFixed(2)}
          </p>
          <p className="text-red-600 font-bold">
            <strong>Amount Due:</strong> ₹
            {((invoice.grandTotal || 0) - (invoice.amountPaid || 0)).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default InvoiceView;
