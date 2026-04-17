// src/components/warehouse/WarehouseTable.jsx

import React from "react";
import CommonTable from "../common/CommonTable";

const WarehouseTable = ({
  warehouses,
  isLoading,
  onEdit,
  onDelete,
  onView,
}) => {
  // Define the column structure with keys matching the API response
  const columns = [
    { header: "Warehouse Name", accessorKey: "Warehousename" },
    { header: "Code", accessorKey: "Warehouseshortcode" },
    { header: "Warehouseaddress", accessorKey: "Warehouseaddress" },
    { header: "Contact Person", accessorKey: "ContactPer" },
    { header: "Status", accessorKey: "Status" },
  ];

  return (
    <CommonTable
      data={warehouses}
      columns={columns}
      isLoading={isLoading}
      onEdit={onEdit}
      onDelete={onDelete}
      onView={onView}
      emptyStateMessage="No warehouses found."
    />
  );
};

export default WarehouseTable;
