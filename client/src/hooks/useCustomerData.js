// src/hooks/useCustomerData.js

import { useState, useEffect, useCallback } from "react";
import * as customerService from "../api/customerService";

export const useCustomerData = () => {
  // Core data states
  const [customers, setCustomers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Filter and Search states
  const [globalSearch, setGlobalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Active");

  // Callback to fetch customers from the API
  const fetchAndSetCustomers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const queryParams = {
        search: globalSearch,
        Status: statusFilter,
      };

      // Remove empty filters
      Object.keys(queryParams).forEach((key) => {
        if (!queryParams[key]) {
          delete queryParams[key];
        }
      });

      const customersData = await customerService.fetchCustomers(queryParams);
      setCustomers(customersData);
    } catch (err) {
      setError("Failed to fetch customers.");
      setCustomers([]);
    } finally {
      setIsLoading(false);
    }
  }, [globalSearch, statusFilter]);

  // Effect to re-fetch customers when filters change
  useEffect(() => {
    fetchAndSetCustomers();
  }, [fetchAndSetCustomers]);

  // Handlers for CRUD operations
  const handleAddCustomer = async (customerData) => {
    await customerService.addCustomer(customerData);
    fetchAndSetCustomers();
  };

  const handleEditCustomer = async (customerData) => {
    const { _id, ...updatePayload } = customerData;
    await customerService.editCustomer(_id, updatePayload);
    fetchAndSetCustomers();
  };

  const handleDeleteCustomer = async (customer) => {
    if (
      window.confirm(
        `Are you sure you want to deactivate ${customer.CustomerName}?`
      )
    ) {
      const dataToUpdate = { Status: "Deactive" };
      await customerService.editCustomer(customer._id, dataToUpdate);
      fetchAndSetCustomers();
    }
  };

  return {
    customers,
    isLoading,
    error,
    globalSearch,
    setGlobalSearch,
    statusFilter,
    setStatusFilter,
    addCustomer: handleAddCustomer,
    editCustomer: handleEditCustomer,
    deleteCustomer: handleDeleteCustomer,
  };
};
