import React, { useState } from "react";
import CommonTable from "../common/CommonTable";
import { FaMoneyBillWave, FaEye, FaEdit } from "react-icons/fa"; // Assuming default actions might be needed
import { downloadInvoicePDF } from "../../utils/InvoicePDF";

const InvoiceTable = ({
  invoices,
  isLoading,
  onEdit,
  onView,
  onRecordPayment,
}) => {
  const [columnFilters, setColumnFilters] = useState({});

  const handleDownloadPDF = async (invoice) => {
    try {
      await downloadInvoicePDF(invoice);
    } catch (error) {
      console.error("Error downloading PDF:", error);
      alert("Failed to download PDF: " + error.message);
    }
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      Draft: "bg-gray-100 text-gray-800",
      Unpaid: "bg-yellow-100 text-yellow-800",
      "Partially Paid": "bg-blue-100 text-blue-800",
      Paid: "bg-green-100 text-green-800",
      Overdue: "bg-red-100 text-red-800",
      Cancelled: "bg-red-200 text-red-900",
    };
    return (
      <span
        className={`px-2 py-1 text-xs font-semibold rounded-full ${
          statusColors[status] || "bg-gray-100"
        }`}
      >
        {status}
      </span>
    );
  };

  const columns = [
    { header: "Invoice No", accessorKey: "invoiceId" },
    { header: "Order No", accessorKey: "orderNo" },
    { header: "Customer", accessorKey: "customerName" },
    {
      header: "Invoice Date",
      accessorKey: "invoiceDate",
      cell: ({ row }) => new Date(row.invoiceDate).toLocaleDateString("en-GB"),
    },
    {
      header: "Due Date",
      accessorKey: "dueDate",
      cell: ({ row }) => new Date(row.dueDate).toLocaleDateString("en-GB"),
    },
    {
      header: "Total Amount",
      accessorKey: "grandTotal",
      cell: ({ row }) => `₹${(row.grandTotal || 0).toLocaleString("en-IN")}`,
    },
    {
      header: "Amount Due",
      accessorKey: "amountDue",
      cell: ({ row }) => (
        <span className="font-bold">
          ₹{(row.amountDue || 0).toLocaleString("en-IN")}
        </span>
      ),
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: ({ row }) => getStatusBadge(row.status),
    },
  ];

  // Using individual action props for clarity as CommonTable expects them
  // This makes it more consistent with your other table implementations.

  return (
    <CommonTable
      columns={columns}
      data={invoices}
      isLoading={isLoading}
      columnFilters={columnFilters}
      setColumnFilters={setColumnFilters}
      emptyStateMessage="No invoices found."
      // --- FIX: Explicitly turn on the action column and provide handlers ---
      showActionColumn={true}
      onView={onView} // Pass the onView handler if you have one
      onEdit={onEdit} // Pass the onEdit handler if you have one
      onRecordPayment={onRecordPayment}
      onPrint={handleDownloadPDF}
      // We can still render custom icons alongside the default ones
      customActions={(row) => (
        <>
          {onRecordPayment &&
            row.status !== "Paid" &&
            row.status !== "Cancelled" && (
              <FaMoneyBillWave
                onClick={() => onRecordPayment(row)}
                className="cursor-pointer text-green-600"
                title="Record Payment"
              />
            )}
        </>
      )}
    />
  );
};

// You can add these to CommonTable or keep them here for local use
CommonTable.ViewAction = ({ onClick }) => (
  <FaEye
    onClick={onClick}
    className="cursor-pointer text-blue-500"
    title="View"
  />
);
CommonTable.EditAction = ({ onClick }) => (
  <FaEdit
    onClick={onClick}
    className="cursor-pointer text-yellow-500"
    title="Edit"
  />
);

export default InvoiceTable;
