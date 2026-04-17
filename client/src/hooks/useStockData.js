import { useState, useEffect, useCallback } from "react";
import * as stockService from "../api/stockService";
// --- FIX: Import from your dedicated warehouseService ---
import * as warehouseService from "../api/warehouseService"; 

export const useStockData = () => {
  const [stock, setStock] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  const [filters, setFilters] = useState({
    status: "All",
    warehouse: "All",
  });
  const [globalSearch, setGlobalSearch] = useState("");

  // Fetch warehouses once on mount for the filter dropdown
  useEffect(() => {
    const loadWarehouses = async () => {
      try {
        // --- FIX: Call the correct service to fetch warehouses ---
        const warehouseData = await warehouseService.fetchWarehouses({ Status: 'Active' });
        setWarehouses(warehouseData);
      } catch (err) {
        console.error("Failed to load warehouses:", err);
        setError("Failed to load warehouses for filtering.");
      }
    };
    loadWarehouses();
  }, []);

  // Callback to fetch stock data based on current filters and search
  const fetchAndSetStock = useCallback(async (currentPage = 1) => {
    setIsLoading(true);
    setError(null);
    try {
      const queryParams = {
        search: globalSearch,
        status: filters.status,
        warehouse: filters.warehouse,
        page: currentPage,
        limit: 20
      };
      
      // Remove empty params to avoid backend issues
      Object.keys(queryParams).forEach(key => {
          if(!queryParams[key] && queryParams[key] !== 0) delete queryParams[key];
      });

      const data = await stockService.fetchStockOverview(queryParams);
      
      setStock(prevStock => {
        if (currentPage === 1) {
          const newData = Array.isArray(data) ? data : (data?.data || []);
          newData.pagination = data?.pagination || {};
          return newData;
        }
        
        const oldData = Array.isArray(prevStock) ? prevStock : (prevStock?.data || []);
        const fetchedData = Array.isArray(data) ? data : (data?.data || []);
        const mergedArray = [...oldData, ...fetchedData];
        mergedArray.pagination = data?.pagination || {};
        return mergedArray;
      });
    } catch (err) {
      setError(err.message || "Failed to fetch stock data.");
      if (currentPage === 1) setStock([]);
    } finally {
      setIsLoading(false);
    }
  }, [globalSearch, filters]);

  // Re-fetch data when either search or filters change
  useEffect(() => {
    setPage(1);
    fetchAndSetStock(1);
  }, [fetchAndSetStock]);

  const loadMore = useCallback(() => {
    const hasMore = stock?.pagination?.hasMore;
    if (hasMore && !isLoading) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchAndSetStock(nextPage);
    }
  }, [page, stock, isLoading, fetchAndSetStock]);

  return {
    stock,
    warehouses,
    isLoading,
    error,
    filters,
    setFilters,
    globalSearch,
    setGlobalSearch,
    loadMore,
  };
};