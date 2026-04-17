// src/pages/Units.jsx

import React, { useState } from "react";
import { useUnitData } from "../../../hooks/useUnitData";
import ActionsHeader from "../../../components/common/ActionsHeader";

import AddEditUnitModal from "../../../components/units/AddEditUnitModel";
import UnitsTable from "../../../components/units/UnitsTable";



// src/pages/Units.jsx



function Units() {
  const {
    units,
    isLoading,
    globalSearch,
    setGlobalSearch,
    statusFilter,
    setStatusFilter,
    addUnit,
    editUnit,
    deleteUnit,
  } = useUnitData();

  const [isModalOpen, setModalOpen] = useState(false);
  const [editingUnit, setEditingUnit] = useState(null);

  const [filters, setFilters] = useState({
    status: statusFilter || 'All',
  });
  
  const filterConfig = {
    status: {
      default: 'All',
      options: [
        { value: 'All', label: 'All Units' },
        { value: 'Active', label: 'Active' },
        { value: 'Deactive', label: 'Deactive' },
      ],
    },
  };
  
  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setStatusFilter(newFilters.status === 'All' ? '' : newFilters.status);
  };

  const handleOpenAddModal = () => {
    setEditingUnit(null);
    setModalOpen(true);
  };

  const handleOpenEditModal = (unit) => {
    setEditingUnit(unit);
    setModalOpen(true);
  };

  const handleSaveUnit = (unitData) => {
    if (editingUnit) {
      editUnit(unitData);
    } else {
      addUnit(unitData);
    }
  };

  const handleViewUnit = (unit) => {
    alert(
      `Viewing Unit Details:\n\n` +
      `Name:   ${unit.UnitName}\n` +
      `Code:   ${unit.ShortCode}\n` +
      `Status: ${unit.Status}`
    );
  };

  return (
    <div className="w-full h-screen bg-gray-100 flex flex-col">
      <ActionsHeader
        title="Units"
        searchPlaceholder="Search units by name or code..."
        globalSearch={globalSearch}
        onGlobalSearchChange={setGlobalSearch}
        filterConfig={filterConfig}
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onAddItem={handleOpenAddModal}
        isPlusIconRotated={isModalOpen}
        headerColor="bg-[#ba871f]" // Custom color for Units page
      />

      <UnitsTable
        units={units}
        isLoading={isLoading}
        onEdit={handleOpenEditModal}
        onDelete={deleteUnit}
        onView={handleViewUnit}
      />
      
      <AddEditUnitModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveUnit}
        unitToEdit={editingUnit}
      />
    </div>
  );
}

export default Units;