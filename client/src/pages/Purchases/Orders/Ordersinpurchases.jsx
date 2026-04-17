import React, { useState, useMemo } from 'react';
import { usePurchaseOrderData } from '../../../hooks/usePurchaseOrderData';
import ActionsHeader from '../../../components/common/ActionsHeader';
import PurchaseOrderTable from '../../../components/PO/PurchaseOrderTable';
import PurchaseOrderFormModal from '../../../components/PO/PurchaseOrderFormModal';
import PurchaseOrderDetailModal from '../../../components/PO/PurchaseOrderDetailModal';
import PurchaseOrderEditModal from '../../../components/PO/PurchaseOrderEditModal';

const PurchaseOrders = () => {
    const {
        purchaseOrders,
        suppliers,
        products,
        isLoading,
        error,
        globalSearch,
        setGlobalSearch,
        filters,
        setFilters,
        createPurchaseOrder,
        updatePurchaseOrder,
    } = usePurchaseOrderData();

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [selectedPoId, setSelectedPoId] = useState(null);
    const [editingPo, setEditingPo] = useState(null);

    const filterConfig = useMemo(() => ({
        status: {
            default: '',
            options: [
                { value: '', label: 'All Statuses' },
                { value: 'Draft', label: 'Draft' },
                { value: 'Ordered', label: 'Ordered' },
                { value: 'Partially Received', label: 'Partially Received' },
                { value: 'Completed', label: 'Completed' },
                { value: 'Cancelled', label: 'Cancelled' },
            ],
        },
        date: true,
    }), []);

    const handleFiltersChange = (newFilters) => {
        setFilters(prev => ({
            ...prev,
            status: newFilters.status || '',
            fromDate: newFilters.startDate || '',
            toDate: newFilters.endDate || '',
        }));
    };

    const handleViewDetails = (po) => {
        setSelectedPoId(po._id);
        setIsDetailOpen(true);
    };

    const handleEdit = (po) => {
        setEditingPo(po);
        setIsEditOpen(true);
    };

    const handleCreateSubmit = async (poData) => {
        try {
            await createPurchaseOrder(poData);
            setIsFormOpen(false);
        } catch (err) {
            alert(`Error: ${err.message}`);
        }
    };

    const handleEditSubmit = async (editData) => {
        try {
            await updatePurchaseOrder(editingPo._id, editData);
            setIsEditOpen(false);
            setEditingPo(null);
        } catch (err) {
            alert(`Error: ${err.message}`);
        }
    };

    return (
        <div className="w-full h-screen bg-gray-100 flex flex-col">
            <ActionsHeader
                title="Purchase Orders"
                searchPlaceholder="Search by PO ID or Supplier..."
                globalSearch={globalSearch}
                onGlobalSearchChange={setGlobalSearch}
                filterConfig={filterConfig}
                filters={{ status: filters.status, startDate: filters.fromDate, endDate: filters.toDate }}
                onFiltersChange={handleFiltersChange}
                onAddItem={() => setIsFormOpen(true)}
            />

            <main className="flex-grow overflow-auto">
                {error && <div className="text-center text-red-500 font-semibold p-4">{error}</div>}
                <PurchaseOrderTable
                    purchaseOrders={purchaseOrders}
                    isLoading={isLoading}
                    onView={handleViewDetails}
                    onEdit={handleEdit}
                />
            </main>

            <PurchaseOrderFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleCreateSubmit}
                suppliers={suppliers}
                products={products}
            />

            <PurchaseOrderEditModal
                isOpen={isEditOpen}
                onClose={() => {
                    setIsEditOpen(false);
                    setEditingPo(null);
                }}
                onSubmit={handleEditSubmit}
                purchaseOrder={editingPo}
            />
            
            <PurchaseOrderDetailModal
                isOpen={isDetailOpen}
                onClose={() => setIsDetailOpen(false)}
                poId={selectedPoId}
            />
        </div>
    );
};

export default PurchaseOrders;
