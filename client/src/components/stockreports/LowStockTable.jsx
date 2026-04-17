import React, { useMemo } from 'react';
import CommonTable from '../common/CommonTable';

const LowStockTable = ({ data, isLoading }) => {
    const { products, transactions } = data;

    const lowStockItems = useMemo(() => {
        return products.map(p => {
            const productTransactions = transactions.filter(t => t.productId === p.productId);
            const qtyIn = productTransactions.reduce((sum, t) => sum + t.quantityIn, 0);
            const qtyOut = productTransactions.reduce((sum, t) => sum + t.quantityOut, 0);
            const currentStock = p.openingStock + qtyIn - qtyOut;
            return {
                ...p,
                currentStock,
                recommendedOrder: p.lowStockAlertLevel - currentStock,
            };
        }).filter(p => p.currentStock < p.lowStockAlertLevel);
    }, [products, transactions]);

    const columns = [
        { header: 'Product Name', accessorKey: 'productName' },
        { header: 'SKU', accessorKey: 'sku' },
        { 
            header: 'Available Stock', 
            accessorKey: 'currentStock',
            cell: ({ row }) => <span className="font-bold text-red-600">{row.currentStock}</span>
        },
        { header: 'Low Stock Alert', accessorKey: 'lowStockAlertLevel' },
        { 
            header: 'Recommended Order', 
            accessorKey: 'recommendedOrder',
            cell: ({ row }) => <span className="font-bold text-blue-600">{row.recommendedOrder}</span>
        },
    ];

    return (
        <CommonTable
            columns={columns}
            data={lowStockItems}
            isLoading={isLoading}
            showActionColumn={false}
            emptyStateMessage="No items are currently low on stock."
        />
    );
};

export default LowStockTable;