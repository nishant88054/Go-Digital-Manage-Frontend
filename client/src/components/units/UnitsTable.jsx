// src/components/units/UnitsTable.jsx

import React from "react";
import CommonTable from "../common/CommonTable";

const UnitsTable = ({
  units,
  isLoading,
  onEdit,
  onDelete,
  onView,
}) => {
  // Column configuration aligned with the new API keys
  const columns = [
    { header: "Unit Name", accessorKey: "UnitName" },
    { header: "Short Code", accessorKey: "ShortCode" },
    { header: "Status", accessorKey: "Status" },
  ];

  return (
    <CommonTable
      data={units}
      columns={columns}
      isLoading={isLoading}
      onEdit={onEdit}
      onDelete={onDelete}
      onView={onView}
      emptyStateMessage="No units found."
    />
  );
};

export default UnitsTable;