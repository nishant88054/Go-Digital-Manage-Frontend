import React, { useState } from 'react';
import CommonTable from '../common/CommonTable';

const PurchaseOrderTable = ({ purchaseOrders, isLoading, onView, onEdit }) => {
    const [columnFilters, setColumnFilters] = useState({});

    const getStatusBadge = (status) => {
        const statusColors = {
            'Draft': 'bg-gray-200 text-gray-800',
            'Ordered': 'bg-blue-200 text-blue-800',
            'Partially Received': 'bg-yellow-200 text-yellow-800',
            'Completed': 'bg-green-200 text-green-800',
            'Cancelled': 'bg-red-200 text-red-800',
        };
        return (
            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColors[status] || 'bg-gray-100'}`}>
                {status}
            </span>
        );
    };

    const columns = [
        { header: 'PO ID', accessorKey: 'poId' },
        { header: 'Supplier', accessorKey: 'supplierName' },
        { header: 'Order Date', accessorKey: 'orderDate', cell: ({ row }) => new Date(row.orderDate).toLocaleDateString('en-GB') },
        { header: 'Expected Delivery', accessorKey: 'expectedDeliveryDate', cell: ({ row }) => new Date(row.expectedDeliveryDate).toLocaleDateString('en-GB') },
        { header: 'Total Amount', accessorKey: 'grandTotal', cell: ({ row }) => `₹${(row.grandTotal || 0).toLocaleString('en-IN')}` },
        { header: 'Status', accessorKey: 'status', cell: ({ row }) => getStatusBadge(row.status) },
    ];

    return (
        <CommonTable
            columns={columns}
            data={purchaseOrders}
            isLoading={isLoading}
            columnFilters={columnFilters}
            setColumnFilters={setColumnFilters}
            showActionColumn={true}
            onView={onView}
            onEdit={onEdit}
            emptyStateMessage="No purchase orders found."
        />
    );
};

export default PurchaseOrderTable;
