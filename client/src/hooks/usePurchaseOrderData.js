import { useState, useEffect, useCallback } from "react";
import * as purchaseOrderService from "../api/purchaseOrderService";
// Assuming you have these services from previous features
import * as supplierService from "../api/supplierService";
import * as productService from "../api/productService";

export const usePurchaseOrderData = () => {
  const [purchaseOrders, setPurchaseOrders] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [globalSearch, setGlobalSearch] = useState("");
  const [filters, setFilters] = useState({
    status: "",
    fromDate: "",
    toDate: "",
  });

  const fetchPOs = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const queryParams = { ...filters, search: globalSearch };
      Object.keys(queryParams).forEach(key => {
        if (!queryParams[key]) delete queryParams[key];
      });
      const data = await purchaseOrderService.fetchPurchaseOrders(queryParams);
      setPurchaseOrders(data);
    } catch (err) {
      setError(err.message || "Failed to fetch purchase orders.");
      setPurchaseOrders([]);
    } finally {
      setIsLoading(false);
    }
  }, [globalSearch, filters]);

  const fetchDependencies = async () => {
    try {
      // Fetch active suppliers and products for the form dropdowns
      const [suppliersData, productsData] = await Promise.all([
        supplierService.fetchSuppliers({ Status: 'Active' }),
        productService.fetchProducts({ Status: 'Active' })
      ]);
      setSuppliers(suppliersData);
      setProducts(productsData);
    } catch (err) {
      setError("Failed to load data for the form. Please refresh the page.");
      console.error("Dependency fetch error:", err);
    }
  };

  useEffect(() => {
    fetchPOs();
  }, [fetchPOs]);

  useEffect(() => {
    fetchDependencies();
  }, []);

  const handleCreatePurchaseOrder = async (poData) => {
    await purchaseOrderService.createPurchaseOrder(poData);
    await fetchPOs(); // Refresh the list
  };

   const updatePurchaseOrderHandler = async (id, updateData) => {
        try {
            await purchaseOrderService.updatePurchaseOrder(id, updateData);
            // Refresh your data using your existing method
            // This depends on how you currently refresh data in your hook
        } catch (error) {
            console.error('Error updating purchase order:', error);
            throw error;
        }
    };

  return {
    purchaseOrders,
    suppliers,
    products,
    isLoading,
    error,
    globalSearch,
    setGlobalSearch,
    filters,
    setFilters,
    createPurchaseOrder: handleCreatePurchaseOrder,
     updatePurchaseOrder: updatePurchaseOrderHandler,
  };
};
