import React, { useState, useMemo } from 'react';
import { useReceiptData } from '../../../hooks/useReceiptData';
import ActionsHeader from '../../../components/common/ActionsHeader';
import ReceiptTable from '../../../components/receipts/ReceiptTable';
import ReceiptFormModal from '../../../components/receipts/ReceiptFormModal';
import ReceiptView from '../../../components/receipts/ReceiptView';

const Receipts = () => {
    const {
        receipts,
        pendingPOs,
        warehouses,
        isLoading,
        error,
        globalSearch,
        setGlobalSearch,
        filters,
        setFilters,
        createReceipt,
    } = useReceiptData();

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedReceipt, setSelectedReceipt] = useState(null);
    const [isViewOpen, setIsViewOpen] = useState(false);

    const filterConfig = useMemo(() => ({
        warehouse: {
            default: '',
            options: [
                { value: '', label: 'All Warehouses' },
                ...warehouses.map(w => ({ value: w._id, label: w.WarehouseName }))
            ],
        },
    }), [warehouses]);

    const handleFiltersChange = (newFilters) => {
        setFilters(prev => ({ ...prev, warehouse: newFilters.warehouse || '' }));
    };

    const handleCreateSubmit = async (receiptData) => {
        try {
            await createReceipt(receiptData);
            setIsFormOpen(false);
        } catch (err) {
            alert(`Error: ${err.message}`);
        }
    };

    const handleViewReceipt = (receipt) => {
        setSelectedReceipt(receipt);
        setIsViewOpen(true);
    };

    const handleCloseView = () => {
        setIsViewOpen(false);
        setSelectedReceipt(null);
    };

    return (
        <div className="w-full h-screen bg-gray-100 flex flex-col">
            <ActionsHeader
                title="Goods Receipts (GRN)"
                searchPlaceholder="Search GRN, PO ID, Supplier..."
                globalSearch={globalSearch}
                onGlobalSearchChange={setGlobalSearch}
                filterConfig={filterConfig}
                filters={{ warehouse: filters.warehouse }}
                onFiltersChange={handleFiltersChange}
                onAddItem={() => setIsFormOpen(true)}
            />

            <main className="flex-grow overflow-auto">
                {error && <div className="text-center text-red-500 font-semibold p-4">{error}</div>}
                
                {isViewOpen ? (
                    <div className="h-full flex flex-col">
                        <div className="p-4 bg-white border-b flex items-center">
                            <button
                                onClick={handleCloseView}
                                className="mr-4 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
                            >
                                ← Back to List
                            </button>
                            <h1 className="text-xl font-semibold">Receipt Details</h1>
                        </div>
                        <div className="flex-grow overflow-auto">
                            <ReceiptView receipt={selectedReceipt} />
                        </div>
                    </div>
                ) : (
                    <ReceiptTable
                        receipts={receipts}
                        isLoading={isLoading}
                        onView={handleViewReceipt}
                    />
                )}
            </main>

            <ReceiptFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleCreateSubmit}
                pendingPOs={pendingPOs}
                warehouses={warehouses}
            />
        </div>
    );
};

export default Receipts;
