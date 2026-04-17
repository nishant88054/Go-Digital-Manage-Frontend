// src/hooks/useUnitData.js

import { useState, useEffect, useCallback } from "react";
import * as unitService from "../api/unitService";

export const useUnitData = () => {
  // Core data states
  const [units, setUnits] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Filter and Search states
  const [globalSearch, setGlobalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Active");

  // Callback to fetch units from the API and update local storage
  const fetchAndSetUnits = useCallback(async () => {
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

      const unitsData = await unitService.fetchUnits(queryParams);
      setUnits(unitsData); // You can keep this if you still need the full data in your component's state

      // --- NEW LOGIC: Filter, map, and cache only active short codes ---

      // 1. Filter units where Status is "Active"
      const activeUnits = unitsData.filter((unit) => unit.Status === "Active");

      // 2. Map the filtered array to get only the ShortCode
      const activeShortCodes = activeUnits.map((unit) => unit.ShortCode);

      // 3. Store the array of short codes in local storage
      localStorage.setItem(
        "activeUnitShortCodes",
        JSON.stringify(activeShortCodes)
      );
    } catch (err) {
      setError("Failed to fetch units.");
      setUnits([]);
    } finally {
      setIsLoading(false);
    }
  }, [globalSearch, statusFilter]);
  // Effect to re-fetch units when filters change
  useEffect(() => {
    fetchAndSetUnits();
  }, [fetchAndSetUnits]);

  // Handlers for CRUD operations that refresh data on success
  const handleAddUnit = async (unitData) => {
    await unitService.addUnit(unitData);
    fetchAndSetUnits(); // Refresh list and local storage cache
  };

  const handleEditUnit = async (unitData) => {
    const { ShortCode, ...updatePayload } = unitData;
    await unitService.editUnit(ShortCode, updatePayload);
    fetchAndSetUnits(); // Refresh list and local storage cache
  };

  const handleDeleteUnit = async (unit) => {
    if (
      window.confirm(`Are you sure you want to deactivate ${unit.UnitName}?`)
    ) {
      await unitService.editUnit(unit.ShortCode, { Status: "Deactive" });
      fetchAndSetUnits(); // Refresh list and local storage cache
    }
  };

  return {
    units,
    isLoading,
    error,
    globalSearch,
    setGlobalSearch,
    statusFilter,
    setStatusFilter,
    addUnit: handleAddUnit,
    editUnit: handleEditUnit,
    deleteUnit: handleDeleteUnit,
  };
};
