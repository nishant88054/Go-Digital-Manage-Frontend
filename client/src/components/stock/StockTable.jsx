import CommonTable from '../common/CommonTable'; // Your provided CommonTable

const StockTable = ({ stockData, isLoading, onViewDetails, onScrollBottom }) => {
    const getStatusBadge = (item) => {
        if (item.totalStock === 0) {
            return <span className="px-2 py-1 text-xs font-semibold bg-red-100 text-red-800 rounded-full">Out of Stock</span>;
        }
        if (item.totalStock < item.lowStockThreshold) {
            return <span className="px-2 py-1 text-xs font-semibold bg-yellow-100 text-yellow-800 rounded-full">Low Stock</span>;
        }
        return <span className="px-2 py-1 text-xs font-semibold bg-green-100 text-green-800 rounded-full">In Stock</span>;
    };

    const columns = [
        { header: 'Product Name', accessorKey: 'name' },
        { header: 'SKU', accessorKey: 'sku' },
        { header: 'UOM', accessorKey: 'uom' },
        { header: 'Total Stock', accessorKey: 'totalStock', cell: ({ row }) => <span className="font-bold">{row.totalStock.toLocaleString()}</span> },
        { header: 'Available Stock', accessorKey: 'availableStock', cell: ({ row }) => <span className="font-bold text-green-700">{row.availableStock.toLocaleString()}</span> },
        { header: 'Stock Value (₹)', accessorKey: 'stockValue', cell: ({ row }) => row.stockValue.toLocaleString('en-IN') },
        { header: 'Status', accessorKey: 'status', cell: ({ row }) => getStatusBadge(row) },
    ];

    return (
        <CommonTable
            columns={columns}
            data={stockData}
            isLoading={isLoading}
            onView={onViewDetails} // Hooking up the view action
            showActionColumn={true} // We only need the 'view' action
            showEditButton={false}   // Assuming CommonTable can hide buttons
            showDeleteButton={false} // or pass 'onEdit={null}' etc.
            onScrollBottom={onScrollBottom}
            emptyStateMessage="No products match the current filters."
        />
    );
};

export default StockTable;