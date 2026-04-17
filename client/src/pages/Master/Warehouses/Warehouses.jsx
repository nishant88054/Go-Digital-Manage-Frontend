// src/pages/Warehouse.jsx

import React, { useState, useEffect, useCallback } from "react";
import * as warehouseService from "@/api/warehouseService";
import ActionsHeader from "@/components/common/ActionsHeader";
import Table from "@/components/common/Table";
import Searchbar from "@/components/common/Searchbar";
import CommonFilters from "@/components/common/CommonFilters";
import AddEditWarehouseModal from "@/components/warehouse/AddEditWarehouseModal";

function Warehouse() {
  // Core data states (formerly in useWarehouseData hook)
  const [warehouses, setWarehouses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Filter and Search states (formerly in useWarehouseData hook)
  const [globalSearch, setGlobalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Active");

  const [isModalOpen, setModalOpen] = useState(false);
  const [editingWarehouse, setEditingWarehouse] = useState(null);

  const [filters, setFilters] = useState({
    status: statusFilter || "All",
  });

  // Callback to fetch warehouses from the API
  const fetchAndSetWarehouses = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const queryParams = {
        search: globalSearch,
        Status: statusFilter,
      };

      // Remove empty filters to avoid sending empty query params
      Object.keys(queryParams).forEach((key) => {
        if (!queryParams[key]) {
          delete queryParams[key];
        }
      });

      const warehousesData = await warehouseService.fetchWarehouses(
        queryParams
      );
      setWarehouses(warehousesData);
    } catch (err) {
      setError("Failed to fetch warehouses.");
      setWarehouses([]);
    } finally {
      setIsLoading(false);
    }
  }, [globalSearch, statusFilter]);

  // Effect to re-fetch warehouses when filters change
  useEffect(() => {
    fetchAndSetWarehouses();
  }, [fetchAndSetWarehouses]);

  // Handlers for CRUD operations that refresh data on success
  const addWarehouse = async (warehouseData) => {
    await warehouseService.addWarehouse(warehouseData);
    fetchAndSetWarehouses();
  };

  const editWarehouse = async (warehouseData) => {
    const { Warehouseshortcode, ...updatePayload } = warehouseData;
    await warehouseService.editWarehouse(Warehouseshortcode, updatePayload);
    fetchAndSetWarehouses();
  };

  const deleteWarehouse = async (warehouse) => {
    if (
      window.confirm(
        `Are you sure you want to deactivate ${warehouse.Warehousename}?`
      )
    ) {
      const dataToUpdate = { Status: "Deactive" };
      await warehouseService.editWarehouse(
        warehouse.Warehouseshortcode,
        dataToUpdate
      );
      fetchAndSetWarehouses();
    }
  };

  const filterConfig = [
    {
      key: "status",
      type: "select",
      placeholder: "All Status",
      options: [
        { value: "All", label: "All Status" },
        { value: "Active", label: "Active" },
        { value: "Deactive", label: "Deactive" },
      ],
    },
  ];

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setStatusFilter(newFilters.status === "All" ? "" : newFilters.status);
  };

  const handleOpenAddModal = () => {
    setEditingWarehouse(null);
    setModalOpen(true);
  };

  const handleOpenEditModal = (warehouse) => {
    setEditingWarehouse(warehouse);
    setModalOpen(true);
  };

  const handleSaveWarehouse = (data) => {
    if (editingWarehouse) {
      editWarehouse(data);
    } else {
      addWarehouse(data);
    }
  };

  const handleViewWarehouse = (warehouse) => {
    alert(
      `Viewing Warehouse Details:\n\n` +
        `Name:            ${warehouse.Warehousename}\n` +
        `Description:   ${warehouse.WHDesc}\n` +
        `Code:             ${warehouse.Warehouseshortcode}\n` +
        `Contact:         ${warehouse.ContactPer} (${warehouse.MobileNo})\n` +
        `Address:         ${warehouse.Warehouseaddress}\n` +
        `Status:           ${warehouse.Status}`
    );
  };



  const columns = [
    { header: "Warehouse Name", accessorKey: "Warehousename", width: "12rem" },
    { header: "Code", accessorKey: "Warehouseshortcode", width: "4rem" },
    { header: "Warehouse Address", accessorKey: "Warehouseaddress", width: "10rem" },
    { header: "Contact Person", accessorKey: "ContactPer", width: "8rem" },
    { header: "Status", accessorKey: "Status", width: "8rem" },
  ];

  return (
    <div className="w-full h-screen bg-gray-100 flex flex-col">
      <ActionsHeader
        title="Warehouses"
        onAddItem={handleOpenAddModal}
        showAddButton={true}
      />
      
      <div className="flex-1 flex flex-col p-1 bg-purple-100 overflow-hidden">
        {/* Top 20% Row: Searchbar (30%) and Filters (70%) */}
        <div className="flex items-center bg-purple-100 gap-4 mb-2 p-2">
          
          <div className="w-[70%]">
            <CommonFilters
              config={filterConfig}
              onChange={handleFiltersChange}
            />
          </div>
          <div className="w-[30%]">
            <Searchbar
              placeholder="Search by name, code, contact..."
              onChange={setGlobalSearch}
              defaultValue={globalSearch}
            />
          </div>
        </div>

        {/* Bottom 80%: Table */}
        <div className="w-full pb-4">
          <Table
            data={warehouses}
            columns={columns}
            isLoading={isLoading}
            onEdit={handleOpenEditModal}
            onDelete={deleteWarehouse}
            onView={handleViewWarehouse}
            emptyStateMessage="No warehouses found."
          />
        </div>
      </div>

      <AddEditWarehouseModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveWarehouse}
        warehouseToEdit={editingWarehouse}
      />
    </div>
  );
}

export default Warehouse;
