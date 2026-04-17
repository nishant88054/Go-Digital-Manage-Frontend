import React, { useState, useEffect } from "react";
import { useReportData } from "../../../hooks/useReportData";
import StockSummaryTable from "../../../components/stockreports/StockSummaryTable";
import LowStockTable from "../../../components/stockreports/LowStockTable";
import StockLedgerView from "../../../components/stockreports/StockLedgerView";
import ActionsHeader from "../../../components/common/ActionsHeader";

const StockReports = () => {
  const {
    reportData,
    warehouses,
    isLoading,
    error,
    filters,
    setFilters,
    fetchReportData,
  } = useReportData();
  const [currentTab, setCurrentTab] = useState("summary");

  // Fetch data when the page loads initially
  useEffect(() => {
    fetchReportData();
  }, []); // Empty dependency array ensures it runs only once on mount

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenerateReport = () => {
    fetchReportData();
  };

  const renderReportContent = () => {
    if (isLoading) {
      return <div className="text-center p-10">Loading report data...</div>;
    }
    if (error) {
      return (
        <div className="text-center p-10 text-red-600 font-semibold">
          {error}
        </div>
      );
    }
    switch (currentTab) {
      case "summary":
        return <StockSummaryTable data={reportData} isLoading={isLoading} />;
      case "low-stock":
        return <LowStockTable data={reportData} isLoading={isLoading} />;
      case "ledger":
        return <StockLedgerView data={reportData} isLoading={isLoading} />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-screen bg-gray-100 flex flex-col">
               
      <ActionsHeader title="Stock Reports" showAddButton = {false}/>

      <div className="p-4 bg-gray-50 border-b">
        {/* Filter Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          <div>
            <label
              htmlFor="fromDate"
              className="block text-sm font-medium text-gray-700"
            >
              From Date
            </label>
            <input
              type="date"
              id="fromDate"
              name="fromDate"
              value={filters.fromDate}
              onChange={handleFilterChange}
              className="mt-1 p-2 w-full border rounded-md"
            />
          </div>
          <div>
            <label
              htmlFor="toDate"
              className="block text-sm font-medium text-gray-700"
            >
              To Date
            </label>
            <input
              type="date"
              id="toDate"
              name="toDate"
              value={filters.toDate}
              onChange={handleFilterChange}
              className="mt-1 p-2 w-full border rounded-md"
            />
          </div>
          <div>
            <label
              htmlFor="warehouse"
              className="block text-sm font-medium text-gray-700"
            >
              Warehouse
            </label>
            <select
              id="warehouse"
              name="warehouse"
              value={filters.warehouse}
              onChange={handleFilterChange}
              className="mt-1 p-2 w-full border rounded-md"
            >
              <option value="all">All Locations</option>
              {warehouses.map((wh) => (
                <option key={wh._id} value={wh._id}>
                  {wh.Warehousename}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={handleGenerateReport}
            disabled={isLoading}
            className="bg-purple-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-purple-700 disabled:bg-purple-300"
          >
            {isLoading ? "Generating..." : "Generate Report"}
          </button>
        </div>
      </div>

      <div className="px-4 border-b">
        {/* Report Tabs */}
        <nav className="flex space-x-4">
          <button
            onClick={() => setCurrentTab("summary")}
            className={`py-3 px-4 text-sm font-medium border-b-2 ${
              currentTab === "summary"
                ? "border-purple-500 text-purple-600"
                : "border-transparent text-gray-500 hover:border-gray-300"
            }`}
          >
            Stock Summary
          </button>
          <button
            onClick={() => setCurrentTab("ledger")}
            className={`py-3 px-4 text-sm font-medium border-b-2 ${
              currentTab === "ledger"
                ? "border-purple-500 text-purple-600"
                : "border-transparent text-gray-500 hover:border-gray-300"
            }`}
          >
            Stock Ledger
          </button>
          <button
            onClick={() => setCurrentTab("low-stock")}
            className={`py-3 px-4 text-sm font-medium border-b-2 ${
              currentTab === "low-stock"
                ? "border-purple-500 text-purple-600"
                : "border-transparent text-gray-500 hover:border-gray-300"
            }`}
          >
            Low Stock
          </button>
        </nav>
      </div>

      {/* Main Content Area */}
      <main className="flex-grow  overflow-auto">
        {renderReportContent()}
      </main>
    </div>
  );
};

export default StockReports;
