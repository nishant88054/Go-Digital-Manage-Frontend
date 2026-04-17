import React from 'react';
import { FaTimes } from 'react-icons/fa';

const StockDetailsModal = ({ item, onClose }) => {
    if (!item) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
                {/* Header */}
                <div className="p-5 border-b flex justify-between items-center">
                    <div>
                        <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-500">{item.sku}</p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <FaTimes size={24} />
                    </button>
                </div>
                {/* Body */}
                <div className="p-6 overflow-y-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <InfoCard title="Total Stock" value={item.totalStock.toLocaleString()} footer={item.uom} color="blue" />
                        <InfoCard title="Available Stock" value={item.availableStock.toLocaleString()} footer="ready to sell" color="green" />
                        <InfoCard title="Low Stock Threshold" value={item.lowStockThreshold.toLocaleString()} footer="minimum level" color="yellow" />
                        <InfoCard title="Total Value" value={`₹${item.stockValue.toLocaleString('en-IN')}`} footer={`@ ₹${item.costPrice.toLocaleString('en-IN')} each`} color="purple" />
                    </div>
                </div>
            </div>
        </div>
    );
};

const InfoCard = ({ title, value, footer, color }) => {
    const colors = {
        blue: 'bg-blue-50 text-blue-800',
        green: 'bg-green-50 text-green-800',
        yellow: 'bg-yellow-50 text-yellow-800',
        purple: 'bg-purple-50 text-purple-800',
    };
    return (
        <div className={`${colors[color]} p-4 rounded-lg`}>
            <p className="text-sm font-medium">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-xs">{footer}</p>
        </div>
    );
}

export default StockDetailsModal;