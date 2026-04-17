import React, { useMemo } from 'react';
import CommonTable from '../common/CommonTable';

const StockSummaryTable = ({ data, isLoading }) => {
    const { products, transactions } = data;

    // Use useMemo to avoid recalculating on every render
    const tableData = useMemo(() => {
        return products.map(p => {
            const productTransactions = transactions.filter(t => t.productId === p.productId);
            const qtyIn = productTransactions.reduce((sum, t) => sum + t.quantityIn, 0);
            const qtyOut = productTransactions.reduce((sum, t) => sum + t.quantityOut, 0);
            const opening = p.openingStock;
            const closing = opening + qtyIn - qtyOut;
            const value = closing * p.costPrice;
            
            return {
                ...p,
                opening,
                qtyIn,
                qtyOut,
                closing,
                stockValue: value,
            };
        });
    }, [products, transactions]);

    const totalInventoryValue = tableData.reduce((sum, item) => sum + item.stockValue, 0);

    const columns = [
        { header: 'Product Name', accessorKey: 'productName' },
        { header: 'SKU', accessorKey: 'sku' },
        { header: 'Opening Stock', accessorKey: 'opening' },
        { header: 'Quantity In', accessorKey: 'qtyIn' },
        { header: 'Quantity Out', accessorKey: 'qtyOut' },
        { header: 'Closing Stock', accessorKey: 'closing' },
        { 
            header: 'Stock Value (₹)', 
            accessorKey: 'stockValue', 
            cell: ({ row }) => row.stockValue.toLocaleString('en-IN'),
        },
    ];

    return (
        <div>
            <CommonTable
                columns={columns}
                data={tableData}
                isLoading={isLoading}
                showActionColumn={false}
                showSrNoColumn={true}
                emptyStateMessage="No data available for the selected filters."
            />
            {/* Table Footer for Total Value */}
            <div className="mt-4 p-4 bg-purple-100 rounded-lg flex justify-end items-center">
                <span className="text-md font-bold text-gray-700 uppercase">Total Inventory Value:</span>
                <span className="ml-4 text-lg font-extrabold text-purple-800">
                    ₹ {totalInventoryValue.toLocaleString('en-IN')}
                </span>
            </div>
        </div>
    );
};

export default StockSummaryTable;