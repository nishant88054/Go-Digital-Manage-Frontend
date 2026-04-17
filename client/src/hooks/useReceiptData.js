import { useState, useEffect, useCallback } from "react";
import * as receiptService from "../api/receiptService";
import * as purchaseOrderService from "../api/purchaseOrderService";
import * as warehouseService from "../api/warehouseService";

export const useReceiptData = () => {
  const [receipts, setReceipts] = useState([]);
  const [pendingPOs, setPendingPOs] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [globalSearch, setGlobalSearch] = useState("");
  const [filters, setFilters] = useState({ warehouse: "" });

  const fetchAndSetReceipts = useCallback(async () => {
    // ... (This function is correct and unchanged)
    setIsLoading(true);
    setError(null);
    try {
      const queryParams = { ...filters, search: globalSearch };
      Object.keys(queryParams).forEach(key => {
        if (!queryParams[key]) delete queryParams[key];
      });
      const data = await receiptService.fetchReceipts(queryParams);
      setReceipts(data);
    } catch (err) {
      setError(err.message || "Failed to fetch receipts.");
      setReceipts([]);
    } finally {
      setIsLoading(false);
    }
  }, [globalSearch, filters]);

  // --- FIX: Updated dependency fetching logic ---
  const fetchDependencies = useCallback(async () => {
    try {
      // Use Promise.all to fetch multiple sets of data in parallel
      const [orderedPOs, partiallyReceivedPOs, warehouseData] = await Promise.all([
        purchaseOrderService.fetchPurchaseOrders({ status: 'Ordered' }),
        purchaseOrderService.fetchPurchaseOrders({ status: 'Partially Received' }),
        warehouseService.fetchWarehouses({ Status: 'Active' })
      ]);
      
      // Combine the results from both PO fetches into a single array
      setPendingPOs([...orderedPOs, ...partiallyReceivedPOs]);
      setWarehouses(warehouseData);
    } catch (err) {
      setError("Failed to load data for the form. Please refresh.");
      console.error("Dependency fetch error:", err);
    }
  }, []);

  useEffect(() => {
    fetchAndSetReceipts();
  }, [fetchAndSetReceipts]);

  useEffect(() => {
    fetchDependencies();
  }, [fetchDependencies]);

  const handleCreateReceipt = async (receiptData) => {
    await receiptService.createReceipt(receiptData);
    await fetchAndSetReceipts();
    await fetchDependencies(); // Also refresh dependencies
  };

  return {
    receipts,
    pendingPOs,
    warehouses,
    isLoading,
    error,
    globalSearch,
    setGlobalSearch,
    filters,
    setFilters,
    createReceipt: handleCreateReceipt,
  };
};

