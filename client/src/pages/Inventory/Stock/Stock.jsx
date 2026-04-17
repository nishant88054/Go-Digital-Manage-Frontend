import React, { useState, useMemo } from 'react';
import StockDetailsModal from '../../../components/stock/StockDetailsModal';
import StockTable from '../../../components/stock/StockTable';
import ActionsHeader from '../../../components/common/ActionsHeader';
import { useStockData } from '../../../hooks/useStockData';

const StockOverview = () => {
    const {
        stock,
        warehouses,
        isLoading,
        error,
        filters,
        setFilters,
        globalSearch,
        setGlobalSearch,
        loadMore
    } = useStockData();

    const [selectedItem, setSelectedItem] = useState(null);

    // useMemo creates the filter config and only updates it when warehouses are loaded.
    const filterConfig = useMemo(() => ({
        status: {
            default: 'All',
            options: [
                { value: 'All', label: 'All Items' },
                { value: 'low', label: 'Low Stock' },
                { value: 'out', label: 'Out of Stock' },
            ],
        },
        warehouse: {
            default: 'All',
            options: [
                { value: 'All', label: 'All Locations' },
                // --- FIX: Ensure correct property 'WarehouseName' is used for the label ---
                ...warehouses.map(w => ({ value: w._id, label: w.Warehousename }))
            ],
        },
    }), [warehouses]);

    const handleFiltersChange = (newFilters) => {
        setFilters(prev => ({...prev, ...newFilters}));
    };

    const handleViewDetails = (item) => {
        setSelectedItem(item);
    };

    return (
        <div className="w-full h-screen bg-gray-100 flex flex-col">
            <ActionsHeader
                title="Stock Overview"
                searchPlaceholder="Search by Name or SKU..."
                globalSearch={globalSearch}
                onGlobalSearchChange={setGlobalSearch}
                filterConfig={filterConfig}
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onAddItem={null}
                showAddButton = {false}
            />

            <main className="flex-grow overflow-auto">
                {error && <div className="text-center text-red-500 font-semibold p-4">{error}</div>}
                <StockTable
                    stockData={stock}
                    isLoading={isLoading}
                    onViewDetails={handleViewDetails}
                    onScrollBottom={loadMore}
                />
            </main>

            <StockDetailsModal
                item={selectedItem}
                onClose={() => setSelectedItem(null)}
            />
        </div>
    );
};

export default StockOverview;