import { useState, useEffect, useCallback } from "react";
import * as dispatchService from "../api/dispatchService";
import * as orderService from "../api/orderService"; // Assuming you have this service
import * as warehouseService from "../api/warehouseService"; // Assuming you have this service

export const useDispatchData = () => {
  const [dispatches, setDispatches] = useState([]);
  const [confirmedOrders, setConfirmedOrders] = useState([]);
  const [activeWarehouses, setActiveWarehouses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [globalSearch, setGlobalSearch] = useState("");
  const [filters, setFilters] = useState({
    status: "",
    fromDate: "",
    toDate: "",
  });

  // Fetches the main list of dispatches based on current filters
  const fetchAndSetDispatches = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const queryParams = { ...filters, search: globalSearch };
      Object.keys(queryParams).forEach(key => {
        if (!queryParams[key]) delete queryParams[key];
      });
      const data = await dispatchService.fetchDispatches(queryParams);
      setDispatches(data);
    } catch (err) {
      setError(err.message || "Failed to fetch dispatches.");
      setDispatches([]);
    } finally {
      setIsLoading(false);
    }
  }, [globalSearch, filters]);

  // Fetches dependencies (confirmed orders, active warehouses) needed for the creation form
  const fetchDependencies = async () => {
      try {
        const ordersData = await orderService.fetchOrders({ OrderStatus: 'Confirmed' });
        setConfirmedOrders(ordersData);

        const warehousesData = await warehouseService.fetchWarehouses({ Status: 'Active' });
        setActiveWarehouses(warehousesData);
      } catch (err) {
          console.error("Failed to fetch form dependencies:", err);
          setError("Could not load data for creating new dispatches. Please refresh.");
      }
  };

  useEffect(() => {
    fetchAndSetDispatches();
  }, [fetchAndSetDispatches]);

  // Load dependencies on initial mount
  useEffect(() => {
      fetchDependencies();
  }, []);

  const handleCreateDispatch = async (dispatchData) => {
    await dispatchService.createDispatch(dispatchData);
    fetchAndSetDispatches(); // Refresh list after creation
  };

  const handleUpdateDispatch = async (id, dispatchData) => {
    await dispatchService.updateDispatch(id, dispatchData);
    fetchAndSetDispatches(); // Refresh list after update
  };

  return {
    dispatches,
    confirmedOrders,
    activeWarehouses,
    isLoading,
    error,
    globalSearch,
    setGlobalSearch,
    filters,
    setFilters,
    createDispatch: handleCreateDispatch,
    updateDispatch: handleUpdateDispatch,
  };
};