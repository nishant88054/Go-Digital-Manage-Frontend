import React, { useState } from 'react'; // Import useState
import CommonTable from '../common/CommonTable'; // Assuming path is correct

const SupplierTable = ({ suppliers, isLoading, onEdit, onDelete }) => {
    // Add state for column filters, even if unused, to pass to CommonTable
    const [columnFilters, setColumnFilters] = useState({});

    const getStatusBadge = (status) => {
        const isActive = status === 'Active';
        return (
            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
                {status}
            </span>
        );
    };

    const columns = [
        { header: 'Supplier Name', accessorKey: 'SupplierName' },
        { header: 'Contact Person', accessorKey: 'ContactPerson' },
        { header: 'Mobile No', accessorKey: 'MobileNo' },
        { header: 'City', accessorKey: 'City' },
        { header: 'GST No', accessorKey: 'GSTNo' },
        { 
            header: 'Status', 
            accessorKey: 'Status',
            cell: ({ row }) => getStatusBadge(row.Status)
        },
    ];

    return (
        <CommonTable
            columns={columns}
            data={suppliers}
            isLoading={isLoading}
            onEdit={onEdit}
            onDelete={onDelete}
            // Pass the required props to CommonTable to prevent the error
            columnFilters={columnFilters}
            setColumnFilters={setColumnFilters}
            showActionColumn={true}
            emptyStateMessage="No suppliers found."
        />
    );
};

export default SupplierTable;

