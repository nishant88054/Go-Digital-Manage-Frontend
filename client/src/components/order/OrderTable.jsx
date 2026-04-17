import React from "react";
import CommonTable from "../common/CommonTable"; // Ensure this path is correct

const OrderTable = ({
  orders,
  isLoading,
  onEdit,
  onDelete,
  onView,
}) => {
  // Column configuration for the orders data
  const columns = [
    { header: 'Order No', accessorKey: 'OrderNo' },
    { header: 'Customer Name', accessorKey: 'CustomerName' },
    { 
      header: 'Order Date', 
      accessorKey: 'OrderDate',
      // CORRECTED: The cell renderer was causing an error. 
      // This now formats the date directly from the row data.
      accessorFn: row => row.OrderDate ? new Date(row.OrderDate).toLocaleDateString() : 'N/A'
    },
    { 
      header: 'Grand Total', 
      accessorKey: 'GrandTotal',
      // CORRECTED: This also now formats the currency directly from the row data.
      accessorFn: row => `₹${(row.GrandTotal || 0).toLocaleString('en-IN')}`
    },
    { header: 'Status', accessorKey: 'OrderStatus' },
  ];

  return (
    <CommonTable
      data={orders}
      columns={columns}
      isLoading={isLoading}
      onEdit={onEdit}
      onDelete={onDelete}
      onView={onView}
      emptyStateMessage="No orders found."
    />
  );
};

export default OrderTable;