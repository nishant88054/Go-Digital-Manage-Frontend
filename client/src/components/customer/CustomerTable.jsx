// src/components/customer/CustomerTable.jsx

import React from "react";
import CommonTable from "../common/CommonTable";

const CustomerTable = ({
  customers,
  isLoading,
  onEdit,
  onDelete,
  onView,
}) => {
  // Define the column structure with keys matching the customer API response
  const columns = [
    { header: 'Customer Name', accessorKey: 'CustomerName' },
    { header: 'Business Name', accessorKey: 'BusinessName' },
    { header: 'Mobile No.', accessorKey: 'MobileNo' },
    { header: 'GST No.', accessorKey: 'GSTNo' },
    { header: 'Credit Limit', accessorKey: 'CreditLimit' },
    { header: 'Status', accessorKey: 'Status' },
  ];

  return (
    <CommonTable
      data={customers}
      columns={columns}
      isLoading={isLoading}
      onEdit={onEdit}
      onDelete={onDelete}
      onView={onView}
      emptyStateMessage="No customers found."
    />
  );
};

export default CustomerTable;