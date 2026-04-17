import { useState, useEffect, useCallback } from "react";
import * as invoiceService from "../api/invoiceService";
import * as orderService from "../api/orderService"; // Assuming you have this service

export const useInvoiceData = () => {
  const [invoices, setInvoices] = useState([]);
  const [invoiceableOrders, setInvoiceableOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [globalSearch, setGlobalSearch] = useState("");
  const [filters, setFilters] = useState({
    status: "",
    fromDate: "",
    toDate: "",
  });

  // Fetches the main list of invoices
  const fetchAndSetInvoices = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const queryParams = { ...filters, search: globalSearch };
      Object.keys(queryParams).forEach(key => {
        if (!queryParams[key]) delete queryParams[key];
      });
      const data = await invoiceService.fetchInvoices(queryParams);
      setInvoices(data);
    } catch (err) {
      setError(err.message || "Failed to fetch invoices.");
      setInvoices([]);
    } finally {
      setIsLoading(false);
    }
  }, [globalSearch, filters]);

  // Fetches orders that are ready to be invoiced
  const fetchDependencies = async () => {
    try {
      // Fetch orders that are Confirmed or Dispatched but not yet fully invoiced
      const ordersData = await orderService.fetchOrders({
        OrderStatus: ["Confirmed", "Dispatched"] // Assuming your backend can take an array
      });
      setInvoiceableOrders(ordersData);
    } catch (err) {
      console.error("Failed to fetch invoiceable orders:", err);
    }
  };

  useEffect(() => {
    fetchAndSetInvoices();
  }, [fetchAndSetInvoices]);

  // Load dependencies on initial mount
  useEffect(() => {
    fetchDependencies();
  }, []);

  const handleCreateInvoice = async (orderId) => {
    await invoiceService.createInvoiceFromOrder(orderId);
    await fetchAndSetInvoices(); // Refresh invoice list
    await fetchDependencies();  // Refresh available orders list
  };

  const handleRecordPayment = async (invoiceId, paymentAmount) => {
    await invoiceService.recordPayment(invoiceId, paymentAmount);
    await fetchAndSetInvoices(); // Refresh invoice list to show updated status/amount due
  };

  return {
    invoices,
    invoiceableOrders,
    isLoading,
    error,
    globalSearch,
    setGlobalSearch,
    filters,
    setFilters,
    createInvoice: handleCreateInvoice,
    recordPayment: handleRecordPayment,
  };
};