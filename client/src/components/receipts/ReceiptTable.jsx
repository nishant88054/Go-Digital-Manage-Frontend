import React, { useState } from 'react';
import CommonTable from '../common/CommonTable';
import { downloadReceiptPDF } from '../../utils/receiptPDF';

const ReceiptTable = ({ receipts, isLoading, onView }) => {
    const [columnFilters, setColumnFilters] = useState({});

    // Add PDF download handler
    const handleDownloadPDF = async (receipt) => {
        try {
            await downloadReceiptPDF(receipt);
        } catch (error) {
            console.error('Error downloading PDF:', error);
            alert('Failed to download PDF: ' + error.message);
        }
    };

    const getStatusBadge = (status) => (
        <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
            {status}
        </span>
    );

    const columns = [
        { header: 'GRN ID', accessorKey: 'grnId' },
        { header: 'PO ID', accessorKey: 'purchaseOrderId', cell: ({ row }) => row.purchaseOrderId?.poId || 'N/A' },
        { header: 'Supplier', accessorKey: 'supplierName' },
        { header: 'Receipt Date', accessorKey: 'receiptDate', cell: ({ row }) => new Date(row.receiptDate).toLocaleDateString('en-GB') },
        { 
            header: 'Status', 
            accessorKey: 'status',
            cell: ({ row }) => getStatusBadge(row.status)
        },
    ];

    return (
        <CommonTable
            columns={columns}
            data={receipts}
            isLoading={isLoading}
            columnFilters={columnFilters}
            setColumnFilters={setColumnFilters}
            showActionColumn={true}
            onView={onView}
            onPrint={handleDownloadPDF} // Use onPrint for PDF download
            emptyStateMessage="No receipts found."
        />
    );
};

export default ReceiptTable;
