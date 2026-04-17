import React, { useState, useMemo } from 'react';
import DispatchFormModal from '../../../components/dispatch/DispatchFormModal';
import DispatchTable from '../../../components/dispatch/DispatchTable';
import ActionsHeader from '../../../components/common/ActionsHeader';
import { useDispatchData } from '../../../hooks/useDispatchData';


const Dispatches = () => {
    const {
        dispatches,
        confirmedOrders,
        activeWarehouses,
        isLoading,
        error,
        globalSearch,
        setGlobalSearch,
        filters,
        setFilters,
        createDispatch,
        updateDispatch,
    } = useDispatchData();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingDispatch, setEditingDispatch] = useState(null);
     const [isSubmitting, setIsSubmitting] = useState(false);

    const filterConfig = useMemo(() => ({
        status: {
            default: '',
            options: [
                { value: '', label: 'All Statuses' },
                { value: 'Pending', label: 'Pending' },
                { value: 'Shipped', label: 'Shipped' },
                { value: 'Delivered', label: 'Delivered' },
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

    const handleOpenAddModal = () => {
        setEditingDispatch(null);
        setIsModalOpen(true);
    };
    
    const handleOpenEditModal = (dispatch) => {
        setEditingDispatch(dispatch);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingDispatch(null);
    };

   const handleFormSubmit = async (formData) => {
        if (isSubmitting) return;
        
        try {
            setIsSubmitting(true);
            let dispatchResponse;
            
            if (editingDispatch) {
                dispatchResponse = await updateDispatch(editingDispatch._id, formData);
            } else {
                // Backend now handles stock movement creation automatically
                dispatchResponse = await createDispatch(formData);
            }
            
            handleCloseModal();
            console.log('Success! Response from server:', formData);
        } catch (err) {
            alert(`Error: ${err.message}`);
        } finally {
            setIsSubmitting(false);
        }
    };




    return (
        <div className="w-full h-screen bg-gray-100 flex flex-col">
            <ActionsHeader
                title="Manage Dispatches"
                searchPlaceholder="Search by Dispatch ID, Order #, etc."
                globalSearch={globalSearch}
                onGlobalSearchChange={setGlobalSearch}
                filterConfig={filterConfig}
                filters={{ status: filters.status, startDate: filters.fromDate, endDate: filters.toDate }}
                onFiltersChange={handleFiltersChange}
                onAddItem={handleOpenAddModal}
            />

            <main className="flex-grow overflow-auto">
                {error && <div className="text-center text-red-500 font-semibold p-4 bg-red-50 rounded-md">{error}</div>}
                <DispatchTable
                    dispatches={dispatches}
                    isLoading={isLoading}
                    onEdit={handleOpenEditModal}
                />
            </main>

            <DispatchFormModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSubmit={handleFormSubmit}
                orders={confirmedOrders}
                warehouses={activeWarehouses}
                initialData={editingDispatch}
            />
        </div>
    );
};

export default Dispatches;
