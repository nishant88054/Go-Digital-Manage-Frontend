import React, { useState, useEffect } from "react";
import ActionButtons from "./ActionButtons";

const Table = ({
  data = [],
  columns = [],
  isLoading,
  onEdit,
  onDelete,
  onView,
  onPrint,
  onMail,
  onRecordPayment,
  customActions,
  onRowClick, // 🔥 row click handler
  getRowId = (row) => row._id,
  emptyStateMessage = "No data found.",
  showActionColumn = true,
  showSrNoColumn = false,
}) => {
  const totalColumns =
    columns.length +
    (showSrNoColumn ? 1 : 0) +
    (showActionColumn ? 1 : 0);

  return (
    <div className="h-full w-full rounded overflow-auto bg-white shadow-sm">
      <table className="w-full text-sm text-left border-collapse">
        
        {/* HEADER */}
        <thead className="sticky top-0 z-10 bg-gray-200 text-gray-800">
          <tr>
            {showSrNoColumn && <th className="px-6 py-4 w-12 font-bold whitespace-nowrap">Sr.</th>}
            {showActionColumn && <th className="px-6 py-4 w-24 font-bold whitespace-nowrap">Action</th>}

            {columns.map((col) => (
              <th 
                key={col.accessorKey} 
                className="px-6 py-4 font-bold whitespace-nowrap"
                style={{ width: col.width || 'auto', minWidth: col.width || '120px', maxWidth: col.width }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        {/* BODY */}
        <tbody>
          {/* Loading */}
          {isLoading && (
            <tr>
              <td colSpan={totalColumns} className="text-center py-6">
                <span className="animate-pulse text-gray-500">
                  Loading data...
                </span>
              </td>
            </tr>
          )}

          {/* Empty */}
          {!isLoading && data.length === 0 && (
            <tr>
              <td colSpan={totalColumns} className="text-center py-6 text-gray-500">
                {emptyStateMessage}
              </td>
            </tr>
          )}

          {/* Rows */}
          {!isLoading &&
            data.map((row, index) => (
              <tr
                key={getRowId(row) || index}
                className="border-b border-gray-800 hover:bg-gray-50 transition-colors cursor-pointer text-gray-800 text-sm"
                onClick={() => onRowClick && onRowClick(row)}
              >
                {showSrNoColumn && (
                  <td className="px-6 py-4">{index + 1}</td>
                )}

                {/* 🔥 Action Column */}
                {showActionColumn && (
                  <td
                    className="px-6 py-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ActionButtons
                      row={row}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onView={onView}
                      onPrint={onPrint}
                      onMail={onMail}
                      onRecordPayment={onRecordPayment}
                      customActions={customActions}
                    />
                  </td>
                )}

                {/* Data Columns */}
                {columns.map((col) => (
                  <td
                    key={col.accessorKey}
                    className={`px-6 py-4 ${
                      col.clickable ? "text-blue-600 hover:underline" : ""
                    }`}
                    style={{ width: col.width || 'auto', minWidth: col.width || '120px', maxWidth: col.width }}
                    onClick={(e) => {
                      if (col.clickable && col.onClick) {
                        e.stopPropagation();
                        col.onClick(row);
                      }
                    }}
                  >
                    {col.cell
                      ? col.cell({ row, index })
                      : row[col.accessorKey]}
                  </td>
                ))}
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;