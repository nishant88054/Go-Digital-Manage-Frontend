import { useState, useEffect, useCallback } from "react";
import * as supplierService from "../api/supplierService";

export const useSupplierData = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // State for filters and search, to be controlled by the UI
  const [globalSearch, setGlobalSearch] = useState("");
  const [filters, setFilters] = useState({ city: "" });

  // Centralized data fetching function
  const fetchAndSetSuppliers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const queryParams = {
        search: globalSearch,
        city: filters.city,
      };
      // Remove empty params
      Object.keys(queryParams).forEach(key => {
        if (!queryParams[key]) delete queryParams[key];
      });

      const data = await supplierService.fetchSuppliers(queryParams);
      setSuppliers(data);
    } catch (err) {
      setError(err.message || "Failed to fetch suppliers.");
      setSuppliers([]);
    } finally {
      setIsLoading(false);
    }
  }, [globalSearch, filters]);

  // Effect to re-fetch data whenever search or filters change
  useEffect(() => {
    fetchAndSetSuppliers();
  }, [fetchAndSetSuppliers]);

  // Handler functions for CRUD operations
  const handleAddSupplier = async (supplierData) => {
    await supplierService.addSupplier(supplierData);
    fetchAndSetSuppliers(); // Refresh data after adding
  };

  const handleUpdateSupplier = async (id, supplierData) => {
    await supplierService.updateSupplier(id, supplierData);
    fetchAndSetSuppliers(); // Refresh data after updating
  };

  const handleDeleteSupplier = async (supplier) => {
    if (window.confirm(`Are you sure you want to deactivate ${supplier.SupplierName}?`)) {
      await supplierService.deactivateSupplier(supplier._id);
      fetchAndSetSuppliers(); // Refresh data after deactivating
    }
  };

  return {
    suppliers,
    isLoading,
    error,
    globalSearch,
    setGlobalSearch,
    filters,
    setFilters,
    addSupplier: handleAddSupplier,
    updateSupplier: handleUpdateSupplier,
    deleteSupplier: handleDeleteSupplier,
  };
};
