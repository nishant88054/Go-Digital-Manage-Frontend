import React, { useState, useEffect } from "react";
import ActionButtons from './ActionButtons';

/**
 * A reusable table component with dynamic columns, filtering, and actions.
 * @param {object[]} data - Array of data objects to display.
 * @param {object[]} columns - Configuration array for table columns.
 * @param {boolean} isLoading - Indicates if data is currently loading.
 * @param {function} [onEdit] - Callback for the edit action.
 * @param {function} [onDelete] - Callback for the delete action.
 * @param {function} [onView] - Callback for the view action.
 * @param {function} [onPrint] - Callback for the print action.
 * @param {function} [onMail] - Callback for the mail action.
 * @param {function} [onRecordPayment] - Callback for the record payment action.
 * @param {object} columnFilters - State object for filter values.
 * @param {function} setColumnFilters - State setter for columnFilters.
 * @param {string} [emptyStateMessage="No data found."] - Message when data is empty.
 * @param {boolean} [showActionColumn=true] - Toggles visibility of the action column.
 * @param {boolean} [showSrNoColumn=true] - Toggles visibility of the serial number column.
 * @param {object[]} [customActions=[]] - Array of custom action objects for ActionButtons.
 * @param {function} [onScrollBottom] - Callback triggered when scrolling to the bottom.
 */
const CommonTable = ({
  data,
  columns,
  isLoading,
  onEdit,
  onDelete,
  onView,
  onPrint,
  onMail,
  columnFilters,
  setColumnFilters,
  emptyStateMessage = "No data found.",
  showActionColumn = true,
  showSrNoColumn = true,
  onRecordPayment,
  customActions = [],
  onScrollBottom,
}) => {
  const [localColumnFilters, setLocalColumnFilters] = useState(columnFilters);
  
  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      setColumnFilters(localColumnFilters);
    }, 500);
    return () => clearTimeout(debounceTimer);
  }, [localColumnFilters, setColumnFilters]);
  
  useEffect(() => {
    setLocalColumnFilters(columnFilters);
  }, [columnFilters]);
  
  const totalColumns =
    columns.length + (showSrNoColumn ? 1 : 0) + (showActionColumn ? 1 : 0);

  // Auto-extract `.data` if wrapped in a pagination response object
  const tableData = Array.isArray(data) 
    ? data 
    : (data?.data && Array.isArray(data.data) ? data.data : []);

  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;
    if (scrollHeight - scrollTop - clientHeight < 10) {
      if (onScrollBottom && !isLoading) {
        onScrollBottom();
      }
    }
  };

  return (
    <div 
      className="m-2 rounded-t-lg flex-grow overflow-auto max-h-[calc(100vh-80px)]"
      onScroll={handleScroll}
    >
      <table className="w-full text-left border-collapse">
        <thead className="sticky top-0 z-20 bg-[#5931fcdd] text-white font-bold shadow-md">
          <tr>
            {showSrNoColumn && <th className="p-3">Sr.</th>}
            {showActionColumn && <th className="p-3">Action</th>}
            {columns.map((column) => (
              <th key={column.accessorKey} className="p-2 align-top">
                <div className="flex flex-col">
                  <span className="py-2 pl-1 min-w-25">{column.header}</span>
                  {column.enableFiltering && (
                    <input
                      type="text"
                      value={localColumnFilters[column.accessorKey] || ""}
                      onChange={(e) =>
                        setLocalColumnFilters((prev) => ({
                          ...prev,
                          [column.accessorKey]: e.target.value,
                        }))
                      }
                      className="max-w-50 text-xs p-1 rounded bg-gray-100 text-black focus:outline-none focus:ring-1 focus:ring-blue-300"
                      placeholder={`Search...`}
                      onClick={(e) => e.stopPropagation()}
                    />
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isLoading && tableData.length === 0 && (
            <tr>
              <td colSpan={totalColumns} className="text-center p-4 text-gray-500">
                Loading...
              </td>
            </tr>
          )}
          {!isLoading && tableData.length === 0 && (
            <tr>
              <td colSpan={totalColumns} className="text-center p-4 text-gray-500">
                {emptyStateMessage}
              </td>
            </tr>
          )}
          {tableData.map((row, index) => (
            <tr
              key={row._id || index}
              className="bg-white border-b-2 border-gray-100 text-black hover:bg-gray-50 transition-colors"
            >
              {showSrNoColumn && <td className="p-3">{index + 1}</td>}
              {showActionColumn && (
                <td className="p-3">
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
              {columns.map((column) => (
                <td key={column.accessorKey} className="p-3">
                  {column.cell
                    ? column.cell({ row, index })
                    : row[column.accessorKey]}
                </td>
              ))}
            </tr>
          ))}
          {/* Infinite Scroll Loader at bottom */}
          {isLoading && tableData.length > 0 && (
            <tr>
              <td colSpan={totalColumns} className="text-center p-4 text-gray-500 font-medium">
                Loading more...
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CommonTable;
