import React, { useState, useMemo } from 'react';
import { useInvoiceData } from '../../../hooks/useInvoiceData';
import RecordPaymentModal from '../../../components/invoices/RecordPaymentModal';
import InvoiceTable from '../../../components/invoices/invoiceTable';
import ActionsHeader from '../../../components/common/ActionsHeader';
import CreateInvoiceModal from '../../../components/invoices/CreateInvoiceModel';
import InvoiceView from './InvoiceView';

const Invoices = () => {
    const {
        invoices,
        invoiceableOrders,
        isLoading,
        error,
        globalSearch,
        setGlobalSearch,
        filters,
        setFilters,
        createInvoice,
        recordPayment,
    } = useInvoiceData();

    // State for managing the modals
    const [isCreateModalOpen, setCreateModalOpen] = useState(false);
    const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);
    const [selectedInvoice, setSelectedInvoice] = useState(null);
    const [viewMode, setViewMode] = useState(false); // ✅ Track list vs view

    // Filter configuration for the ActionsHeader
    const filterConfig = useMemo(() => ({
        status: {
            default: '',
            options: [
                { value: '', label: 'All Statuses' },
                { value: 'Unpaid', label: 'Unpaid' },
                { value: 'Partially Paid', label: 'Partially Paid'},
                { value: 'Paid', label: 'Paid' },
                { value: 'Overdue', label: 'Overdue' },
            ],
        },
        date: true,
    }), []);

    const handleFiltersChange = (newFilters) => {
        setFilters(prev => ({
            ...prev,
            status: newFilters.status || '',
            fromDate: newFilters.startDate || '',
            toDate: newFilters.endDate || '',
        }));
    };

    const handleOpenRecordPaymentModal = (invoice) => {
        setSelectedInvoice(invoice);
        setPaymentModalOpen(true);
    };

    const handleCreateSubmit = async (orderId) => {
        try {
            await createInvoice(orderId);
            setCreateModalOpen(false);
        } catch (err) {
            alert(`Error: ${err.message}`);
        }
    };

    const handleViewInvoice = (invoice) => {
        setSelectedInvoice(invoice);
        setViewMode(true); // ✅ Switch to view mode
    };

    const handleBackToList = () => {
        setSelectedInvoice(null);
        setViewMode(false); // ✅ Back to list mode
    };

    const handlePaymentSubmit = async (invoiceId, amount) => {
        try {
            await recordPayment(invoiceId, amount);
            setPaymentModalOpen(false);
            setSelectedInvoice(null);
        } catch (err) {
            alert(`Error: ${err.message}`);
        }
    };

    return (
        <div className="w-full h-screen bg-gray-100 flex flex-col">
            <ActionsHeader
                title="Sales Invoices"
                searchPlaceholder="Search by Invoice #, Order #, Customer..."
                globalSearch={globalSearch}
                onGlobalSearchChange={setGlobalSearch}
                filterConfig={filterConfig}
                filters={{ status: filters.status, startDate: filters.fromDate, endDate: filters.toDate }}
                onFiltersChange={handleFiltersChange}
                onAddItem={() => setCreateModalOpen(true)}
            />

            <main className="flex-grow overflow-auto">
                {error && <div className="text-center text-red-500 font-semibold p-4">{error}</div>}

                {/* ✅ Conditional rendering */}
                {!viewMode ? (
                    <InvoiceTable
                        invoices={invoices}
                        isLoading={isLoading}
                        onRecordPayment={handleOpenRecordPaymentModal}
                        onView={handleViewInvoice}
                    />
                ) : (
                    <div>
                        <button
                            className="mb-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                            onClick={handleBackToList}
                        >
                            ← Back to Invoices
                        </button>
                        <InvoiceView invoice={selectedInvoice} />
                    </div>
                )}
            </main>

            <CreateInvoiceModal
                isOpen={isCreateModalOpen}
                onClose={() => setCreateModalOpen(false)}
                onSubmit={handleCreateSubmit}
                orders={invoiceableOrders}
            />

            <RecordPaymentModal
                isOpen={isPaymentModalOpen}
                onClose={() => setPaymentModalOpen(false)}
                onSubmit={handlePaymentSubmit}
                invoice={selectedInvoice}
            />
        </div>
    );
};

export default Invoices;
