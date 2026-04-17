import React, { useState, useMemo } from 'react';
import CommonTable from '../common/CommonTable';

const StockLedgerView = ({ data, isLoading }) => {
    const { products, transactions } = data;
    const [selectedProductId, setSelectedProductId] = useState('');

    const ledgerData = useMemo(() => {
        if (!selectedProductId) return [];

        const product = products.find(p => p.productId === selectedProductId);
        if (!product) return [];
        
        const productTransactions = transactions.filter(t => t.productId === selectedProductId);
        
        let runningBalance = product.openingStock;
        const processedTransactions = productTransactions.map(t => {
            runningBalance += t.quantityIn - t.quantityOut;
            return {
                ...t,
                runningBalance,
            };
        });

        // Add opening balance as the first row for context
        return [
            {
                date: '---',
                transactionType: 'Opening Balance',
                referenceId: '---',
                quantityIn: '',
                quantityOut: '',
                runningBalance: product.openingStock
            },
            ...processedTransactions
        ];
    }, [selectedProductId, products, transactions]);

    const columns = [
        { header: 'Date', accessorKey: 'date', cell: ({row}) => row.date !== '---' ? new Date(row.date).toLocaleDateString('en-CA') : '---' },
        { header: 'Transaction Type', accessorKey: 'transactionType' },
        { header: 'Reference', accessorKey: 'referenceId' },
        { header: 'Qty In', accessorKey: 'quantityIn' },
        { header: 'Qty Out', accessorKey: 'quantityOut' },
        { header: 'Running Balance', accessorKey: 'runningBalance' },
    ];

    return (
        <div>
            {/* Product Selector */}
            <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <label htmlFor="product-select" className="block text-sm font-medium text-gray-700 mb-2">
                    Select a Product to view its detailed transaction history:
                </label>
                <select
                    id="product-select"
                    value={selectedProductId}
                    onChange={(e) => setSelectedProductId(e.target.value)}
                    className="w-full md:w-1/2 p-2 border border-gray-300 rounded-md shadow-sm"
                    disabled={isLoading}
                >
                    <option value="">-- Select Product --</option>
                    {products.map(p => (
                        <option key={p.productId} value={p.productId}>
                            {p.productName} ({p.sku})
                        </option>
                    ))}
                </select>
            </div>

            {/* Ledger Table */}
            {selectedProductId && (
                 <CommonTable
                    columns={columns}
                    data={ledgerData}
                    isLoading={isLoading}
                    showActionColumn={false}
                    showSrNoColumn={false}
                 />
            )}
        </div>
    );
};

export default StockLedgerView;