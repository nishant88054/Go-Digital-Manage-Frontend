import { useState, useEffect, useCallback } from "react";
import * as reportService from "../api/reportService";

// Helper to get the start and end of the current month
const getInitialDateRange = () => {
    const date = new Date();
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).toISOString().split('T')[0];
    const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).toISOString().split('T')[0];
    return { fromDate: firstDay, toDate: lastDay };
};

export const useReportData = () => {
  // Core data states
  const [reportData, setReportData] = useState({ products: [], transactions: [] });
  const [warehouses, setWarehouses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Filter states
  const [filters, setFilters] = useState({
    ...getInitialDateRange(),
    warehouse: "all",
  });

  // Fetch warehouses only once on component mount
  useEffect(() => {
    const loadWarehouses = async () => {
      try {
        const warehouseData = await reportService.fetchWarehouses();
        setWarehouses(warehouseData);
      } catch (err) {
        setError("Failed to load warehouses.");
        console.error(err);
      }
    };
    loadWarehouses();
  }, []);

  // Callback to fetch the main report data from the API
  const fetchAndSetReportData = useCallback(async () => {
    if (!filters.fromDate || !filters.toDate) {
      return; // Don't fetch if dates are missing
    }
    
    setIsLoading(true);
    setError(null);
    try {
      const data = await reportService.fetchReportData(filters);
      setReportData(data);
    } catch (err) {
      setError(err.message || "Failed to fetch report data.");
      setReportData({ products: [], transactions: [] }); // Reset data on error
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  return {
    reportData,
    warehouses,
    isLoading,
    error,
    filters,
    setFilters,
    fetchReportData: fetchAndSetReportData,
  };
};