import { useState, useEffect, useCallback } from "react";
import * as orderService from "../api/orderService";

export const useOrderData = () => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Filter and Search states
  const [globalSearch, setGlobalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Pending Approval"); // Default to pending

  const fetchAndSetOrders = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const queryParams = {
        search: globalSearch,
        OrderStatus: statusFilter,
        Status: "Active",
      };

      Object.keys(queryParams).forEach((key) => {
        if (!queryParams[key]) {
          delete queryParams[key];
        }
      });

      const ordersData = await orderService.fetchOrders(queryParams);
      setOrders(ordersData);
    } catch (err) {
      setError("Failed to fetch orders.");
      setOrders([]);
    } finally {
      setIsLoading(false);
    }
  }, [globalSearch, statusFilter]);

  useEffect(() => {
    fetchAndSetOrders();
  }, [fetchAndSetOrders]);

  const deleteOrder = async (order) => {
    if (
      window.confirm(
        `Are you sure you want to deactivate Order ${order.OrderNo}?`
      )
    ) {
      try {
        await orderService.editOrder(order._id, { Status: "Deactive" });
        fetchAndSetOrders();
      } catch (error) {
        console.error("Failed to deactivate order:", error);
        alert("An error occurred while deactivating the order.");
      }
    }
  };

  return {
    orders,
    isLoading,
    error,
    globalSearch,
    setGlobalSearch,
    statusFilter,
    setStatusFilter,
    deleteOrder,
  };
};
