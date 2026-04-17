import React, { useState, useMemo } from 'react';
import { useSupplierData } from '../../../hooks/useSupplierData';
import SupplierFormModal from '../../../components/supplier/SupplierFormModal';
import SupplierTable from '../../../components/supplier/SupplierTable';
import ActionsHeader from '../../../components/common/ActionsHeader';

const Suppliers = () => {
    const {
        suppliers,
        isLoading,
        error,
        globalSearch,
        setGlobalSearch,
        filters,
        setFilters,
        addSupplier,
        updateSupplier,
        deleteSupplier
    } = useSupplierData();

    // State to manage the modal visibility and editing data
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSupplier, setEditingSupplier] = useState(null);

    // This config drives the filter dialog in the ActionsHeader
    const filterConfig = useMemo(() => ({
        // You can add more filters here as your backend evolves
        city: {
            // For now, it's a simple text input handled by ActionsHeader logic
            // In the future, you could fetch unique cities to populate a dropdown
        }
    }), []);

    const handleFiltersChange = (newFilters) => {
        setFilters(prev => ({ ...prev, city: newFilters.city || '' }));
    };

    const handleOpenAddModal = () => {
        setEditingSupplier(null); // Clear editing data for a new entry
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (supplier) => {
        setEditingSupplier(supplier);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingSupplier(null);
    };

    const handleFormSubmit = async (formData) => {
        try {
            if (editingSupplier) {
                // We are editing an existing supplier
                await updateSupplier(editingSupplier._id, formData);
            } else {
                // We are adding a new supplier
                await addSupplier(formData);
            }
            handleCloseModal();
        } catch (err) {
            alert(`Error: ${err.message}`); // Simple error feedback
        }
    };

    return (
        <div className="w-full h-screen bg-gray-100 flex flex-col">
            <ActionsHeader
                title="Suppliers"
                searchPlaceholder="Search by name, contact, GST..."
                globalSearch={globalSearch}
                onGlobalSearchChange={setGlobalSearch}
                filterConfig={filterConfig}
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onAddItem={handleOpenAddModal}
            />

            <main className="flex-grow overflow-auto">
                {error && <div className="text-center text-red-500 font-semibold p-4 bg-red-50 rounded-md">{error}</div>}
                <SupplierTable
                    suppliers={suppliers}
                    isLoading={isLoading}
                    onEdit={handleOpenEditModal}
                    onDelete={deleteSupplier}
                />
            </main>

            <SupplierFormModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSubmit={handleFormSubmit}
                initialData={editingSupplier}
            />
        </div>
    );
};

export default Suppliers;

