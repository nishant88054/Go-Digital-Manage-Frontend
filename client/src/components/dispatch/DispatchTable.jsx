import React, { useState } from 'react';
import CommonTable from '../common/CommonTable';

const DispatchTable = ({ dispatches, isLoading, onEdit }) => {
    const [columnFilters, setColumnFilters] = useState({});

    const getStatusBadge = (status) => {
        const statusColors = {
            'Pending': 'bg-yellow-100 text-yellow-800',
            'Shipped': 'bg-blue-100 text-blue-800',
            'Delivered': 'bg-green-100 text-green-800',
            'Cancelled': 'bg-red-100 text-red-800',
        };
        return (
            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColors[status] || 'bg-gray-100 text-gray-800'}`}>
                {status}
            </span>
        );
    };

    const columns = [
        { header: 'Dispatch No', accessorKey: 'dispatchId' },
         { 
    header: 'Order No',
    accessorKey: 'orderId',
    cell: ({ row }) => row.orderId?.OrderNo || '-' 
  },
        { header: 'Customer', accessorKey: 'customerName' },
        { 
            header: 'Dispatch Date', 
            accessorKey: 'dispatchDate',
            cell: ({ row }) => new Date(row.dispatchDate).toLocaleDateString('en-GB')
        },
        { header: 'Tracking ID', accessorKey: 'trackingId' },
        { header: 'Transport', accessorKey: 'transport' },
        { 
            header: 'Status', 
            accessorKey: 'status',
            cell: ({ row }) => getStatusBadge(row.status)
        },
    ];

    return (
        <CommonTable
            columns={columns}
            data={dispatches}
            isLoading={isLoading}
            onEdit={onEdit}
            columnFilters={columnFilters}
            setColumnFilters={setColumnFilters}
            showActionColumn={true}
            emptyStateMessage="No dispatches found for the selected criteria."
        />
    );
};

export default DispatchTable;