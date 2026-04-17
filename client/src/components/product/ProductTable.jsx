// src/components/product/ProductTable.jsx

import React from "react";
import CommonTable from "../common/CommonTable";

const ProductTable = ({
  products,
  isLoading,
  onEdit,
  onDelete,
  onView,
  onScrollBottom,
}) => {
  // Column configuration aligned with the new API keys
  const columns = [
    { header: "Product Name", accessorKey: "ProductName" },
    { header: "SKU", accessorKey: "SKU" },
    { header: "UOM", accessorKey: "UOM" },
    { header: "Selling Price", accessorKey: "SellPrice" },
    { header: "Current Stock", accessorKey: "CurStock" },
    { header: "Status", accessorKey: "Status" },
  ];

  return (
    <CommonTable
      data={products}
      columns={columns}
      isLoading={isLoading}
      onEdit={onEdit}
      onDelete={onDelete}
      onView={onView}
      onScrollBottom={onScrollBottom}
      emptyStateMessage="No products found."
    />
  );
};

export default ProductTable;