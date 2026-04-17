// src/components/common/ActionsHeader.jsx
// A reusable header component with a title, clickable search, flexible filtering, username, and an add button.
import React, { useState, useRef, useEffect } from "react";
import { FaRegUserCircle, FaSearch, FaFilter, FaTimes } from "react-icons/fa";
import { IoIosAddCircle } from "react-icons/io";
const ActionsHeader = ({
  title, // For the page title on the left
  searchPlaceholder,
  globalSearch,
  onGlobalSearchChange,
  
  // Filter configuration props
  filterConfig = {}, // Object to configure which filters to show
  filters = {}, // Current filter values
  onFiltersChange, // Function to handle filter changes
  
  onAddItem,
  showAddButton = true,
}) => {
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [isFilterDialogOpen, setIsFilterDialogOpen] = useState(false);
  const [tempFilters, setTempFilters] = useState(filters);
  const [localSearch, setLocalSearch] = useState(globalSearch);
  const searchContainerRef = useRef(null);
  const filterDialogRef = useRef(null);
  const storedUserName = localStorage.getItem("UserName") || "User";
  const storedDepartment = localStorage.getItem("userDepartment") || "Dept";
  const displayUserName = `${storedUserName} (${storedDepartment})`;
  useEffect(() => {
    setLocalSearch(globalSearch);
  }, [globalSearch]);
  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      if (onGlobalSearchChange) {
        onGlobalSearchChange(localSearch);
      }
    }, 500); // 500ms delay
    return () => clearTimeout(debounceTimer);
  }, [localSearch, onGlobalSearchChange]);
  // Effect to handle clicks outside of the search input to close it
  useEffect(() => {
    // If neither the search nor the filter dialog is open, do nothing.
    if (!isSearchVisible && !isFilterDialogOpen) {
      return;
    }
    const handleClickOutside = (event) => {
      // Logic to close the search input
      if (
        isSearchVisible &&
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setIsSearchVisible(false);
      }
      
      // Logic to close the filter dialog
      if (
        isFilterDialogOpen &&
        filterDialogRef.current &&
        !filterDialogRef.current.contains(event.target) &&
        !event.target.closest('.filter-button')
      ) {
        setIsFilterDialogOpen(false);
        setTempFilters(filters); // Reset temp filters if cancelled
      }
    };
    // Add the event listener now that we know something is open
    document.addEventListener("mousedown", handleClickOutside);
    
    // The cleanup function will remove the listener when the component
    // re-renders or unmounts.
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
    // The effect now correctly depends on the visibility states.
  }, [isSearchVisible, isFilterDialogOpen, filters]);
  // Handle filter apply
  const handleApplyFilters = () => {
    if (onFiltersChange) {
      onFiltersChange(tempFilters);
    }
    setIsFilterDialogOpen(false);
  };
  // Handle filter reset
  const handleResetFilters = () => {
    const resetFilters = {};
    if (filterConfig.status) resetFilters.status = filterConfig.status.default || 'All';
    if (filterConfig.date) {
      resetFilters.startDate = '';
      resetFilters.endDate = '';
    }
    if (filterConfig.department) resetFilters.department = filterConfig.department.default || 'All';
    if (filterConfig.warehouse) resetFilters.warehouse = filterConfig.warehouse.default || 'All';
    if (filterConfig.fromDate) resetFilters.fromDate = '';
    if (filterConfig.toDate) resetFilters.toDate = '';
    
    setTempFilters(resetFilters);
  };
  // Check if any filters are active
  const hasActiveFilters = () => {
    if (filterConfig.status && tempFilters.status && tempFilters.status !== 'All') return true;
    if (filterConfig.date && (tempFilters.startDate || tempFilters.endDate)) return true;
    if (filterConfig.department && tempFilters.department && tempFilters.department !== 'All') return true;
    if (filterConfig.warehouse && tempFilters.warehouse && tempFilters.warehouse !== 'All') return true;
    if (filterConfig.fromDate && tempFilters.fromDate) return true;
    if (filterConfig.toDate && tempFilters.toDate) return true;
    return false;
  };
  return (
    <>
      {/* Main Header */}
      <div className="w-full h-16 bg-purple-400 flex items-center justify-between px-4 z-20 relative">
        {/* Left Side: Page Title */}
        <div className="flex-shrink-0">
          <h2 className="text-xl font-bold text-black">{title || "Page Title"}</h2>
        </div>
        {/* Right Side: All Actions */}
        <div className="flex items-center gap-4">
          {/* Search Section */}
          {onGlobalSearchChange && (
          <div ref={searchContainerRef} className="relative flex items-center">
            <button
              onClick={() => setIsSearchVisible(!isSearchVisible)}
              className="p-2 rounded-full hover:bg-white/20 transition-colors"
            >
              <FaSearch className="h-6 w-6 cursor-pointer text-black" />
            </button>
           <input
 type="search"
 value={localSearch} // Use local state
 onChange={(e) => setLocalSearch(e.target.value)} // Update local state
 className={`transition-all duration-300 ease-in-out h-10 block text-md text-green-950 placeholder:text-gray-400 border rounded-lg bg-blue-50 outline-none
   ${
     isSearchVisible
       ? "w-48 md:w-64 p-2 ps-4 opacity-100"
       : "w-0 p-0 opacity-0"
   }`}
 placeholder={searchPlaceholder || "Search..."}
 onMouseDown={(e) => e.stopPropagation()}
/>
          </div>
          )}
          {/* Filter Button */}
          {Object.keys(filterConfig).length > 0 && (
            <div className="relative">
              <button
                className={`filter-button cursor-pointer p-2 rounded-full transition-colors flex items-center gap-2 ${
                  hasActiveFilters() 
                    ? 'bg-blue-600 text-white' 
                    : 'hover:bg-white/20 text-black'
                }`}
                onClick={() => setIsFilterDialogOpen(!isFilterDialogOpen)}
              >
                <FaFilter className="h-5 w-5" />
                {hasActiveFilters() && (
                  <span className="bg-red-500 text-white text-xs rounded-full w-2 h-2"></span>
                )}
              </button>
            </div>
          )}
          {/* Add Item Button */}
          {showAddButton && (
  <div>
    <button
      className="relative flex justify-center items-center rounded-full text-4xl font-bold text-white cursor-pointer bg-blue-800 hover:bg-blue-700 transition-colors"
      onClick={onAddItem}
    >
      <IoIosAddCircle />
    </button>
  </div>
)}
          {/* User Avatar */}
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <FaRegUserCircle className="text-white text-lg" />
          </div>
          {/* User Name Display */}
          <div className="hidden md:block">
            <span className="text-black font-semibold">{displayUserName}</span>
          </div>
        </div>
      </div>
      {/* Filter Dialog */}
      {isFilterDialogOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-[5px] flex items-center justify-center z-50">
          <div 
            ref={filterDialogRef}
            className="bg-gradient-to-r from-purple-400/80 to-purple-500/80 backdrop-blur-md rounded-xl shadow-2xl border border-white/20 w-96 max-w-[90vw] max-h-[90vh] overflow-hidden"
          >
            {/* Dialog Header */}
            <div className="bg-gradient-to-r from-blue-400/80 to-blue-500/80 backdrop-blur-sm px-6 py-4 flex items-center justify-between border-b border-white/20">
              <h3 className="text-xl font-bold text-white drop-shadow-sm">Filter Options</h3>
              <button
                onClick={() => setIsFilterDialogOpen(false)}
                className="p-1 rounded-full hover:bg-white/20 transition-colors"
              >
                <FaTimes className="h-5 w-5 text-white drop-shadow-sm cursor-pointer" />
              </button>
            </div>
            {/* Dialog Content */}
            <div className="p-6 space-y-6 bg-white/40 backdrop-blur-sm">
              {/* Status Filter */}
              {filterConfig.status && (
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2 drop-shadow-sm">
                    Status
                  </label>
                  <select
                    value={tempFilters.status || filterConfig.status.default || 'All'}
                    onChange={(e) => setTempFilters({...tempFilters, status: e.target.value})}
                    className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/60 backdrop-blur-sm text-gray-800 focus:ring-2 focus:ring-purple-400/50 focus:border-purple-400/50 focus:bg-white/80 transition-all outline-none shadow-lg"
                  >
                    {filterConfig.status.options?.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              {/* Date Filter */}
              {filterConfig.date && (
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2 drop-shadow-sm">
                    Date Range
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-gray-700 mb-1 drop-shadow-sm">Start Date</label>
                      <input
                        type="date"
                        value={tempFilters.startDate || ''}
                        onChange={(e) => setTempFilters({...tempFilters, startDate: e.target.value})}
                        className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/60 backdrop-blur-sm text-gray-800 focus:ring-2 focus:ring-purple-400/50 focus:border-purple-400/50 focus:bg-white/80 transition-all outline-none text-sm shadow-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-700 mb-1 drop-shadow-sm">End Date</label>
                      <input
                        type="date"
                        value={tempFilters.endDate || ''}
                        onChange={(e) => setTempFilters({...tempFilters, endDate: e.target.value})}
                        className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/60 backdrop-blur-sm text-gray-800 focus:ring-2 focus:ring-purple-400/50 focus:border-purple-400/50 focus:bg-white/80 transition-all outline-none text-sm shadow-lg"
                      />
                    </div>
                  </div>
                </div>
              )}
              {/* Department Filter */}
              {filterConfig.department && (
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2 drop-shadow-sm">
                    Department
                  </label>
                  <select
                    value={tempFilters.department || filterConfig.department.default || 'All'}
                    onChange={(e) => setTempFilters({...tempFilters, department: e.target.value})}
                    className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/60 backdrop-blur-sm text-gray-800 focus:ring-2 focus:ring-purple-400/50 focus:border-purple-400/50 focus:bg-white/80 transition-all outline-none shadow-lg"
                  >
                    {filterConfig.department.options?.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              {/* Warehouse Filter (new optional) */}
              {filterConfig.warehouse && (
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2 drop-shadow-sm">
                    Warehouse
                  </label>
                  <select
                    value={tempFilters.warehouse || filterConfig.warehouse.default || 'All'}
                    onChange={(e) => setTempFilters({...tempFilters, warehouse: e.target.value})}
                    className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/60 backdrop-blur-sm text-gray-800 focus:ring-2 focus:ring-purple-400/50 focus:border-purple-400/50 focus:bg-white/80 transition-all outline-none shadow-lg"
                  >
                    {filterConfig.warehouse.options?.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              {/* From Date Filter (new optional) */}
              {filterConfig.fromDate && (
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2 drop-shadow-sm">
                    From Date
                  </label>
                  <input
                    type="date"
                    value={tempFilters.fromDate || ''}
                    onChange={(e) => setTempFilters({...tempFilters, fromDate: e.target.value})}
                    className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/60 backdrop-blur-sm text-gray-800 focus:ring-2 focus:ring-purple-400/50 focus:border-purple-400/50 focus:bg-white/80 transition-all outline-none shadow-lg"
                  />
                </div>
              )}
              {/* To Date Filter (new optional) */}
              {filterConfig.toDate && (
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2 drop-shadow-sm">
                    To Date
                  </label>
                  <input
                    type="date"
                    value={tempFilters.toDate || ''}
                    onChange={(e) => setTempFilters({...tempFilters, toDate: e.target.value})}
                    className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/60 backdrop-blur-sm text-gray-800 focus:ring-2 focus:ring-purple-400/50 focus:border-purple-400/50 focus:bg-white/80 transition-all outline-none shadow-lg"
                  />
                </div>
              )}
            </div>
            {/* Dialog Footer */}
            <div className="bg-white/30 backdrop-blur-sm px-6 py-4 flex items-center justify-between border-t border-white/20">
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 cursor-pointer text-sm font-medium text-gray-700 bg-white/60 backdrop-blur-sm border border-white/30 rounded-lg hover:bg-white/80 transition-all shadow-lg"
              >
                Reset
              </button>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setIsFilterDialogOpen(false);
                    setTempFilters(filters);
                  }}
                  className="px-4 py-2 cursor-pointer text-sm font-medium text-gray-700 bg-white/60 backdrop-blur-sm border border-white/30 rounded-lg hover:bg-white/80 transition-all shadow-lg"
                >
                  Cancel
                </button>
                <button
                  onClick={handleApplyFilters}
                  className="px-4 py-2 text-sm cursor-pointer font-medium text-white bg-gradient-to-r from-blue-600/80 to-blue-700/80 backdrop-blur-sm rounded-lg hover:from-blue-700/90 hover:to-blue-800/90 transition-all shadow-lg border border-white/20"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
export default ActionsHeader;
