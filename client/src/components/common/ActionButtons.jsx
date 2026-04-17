import React from 'react';
import { FaEdit, FaTrash, FaEye, FaPrint, FaEnvelope, FaMoneyBillWave } from 'react-icons/fa';

const ActionButtons = ({ 
    row, 
    onEdit, 
    onDelete, 
    onView, 
    onPrint, 
    onMail, 
    onRecordPayment,
    customActions 
}) => {
    // Safe handling of customActions
    const safeCustomActions = Array.isArray(customActions) ? customActions : [];

    return (
        <div className="flex flex-row items-center space-x-3">
            {/* Standard Actions */}
            {onEdit && (
                <FaEdit
                    onClick={() => onEdit(row)}
                    className="cursor-pointer text-blue-500 hover:text-blue-700"
                    title="Edit"
                />
            )}
            
            {onDelete && (
                <FaTrash
                    onClick={() => onDelete(row)}
                    className="cursor-pointer text-red-500 hover:text-red-700"
                    title="Delete"
                />
            )}
            
            {onView && (
                <FaEye
                    onClick={() => onView(row)}
                    className="cursor-pointer text-green-500 hover:text-green-700"
                    title="View"
                />
            )}
            
            {/* Extended Actions */}
            {onPrint && (
                <FaPrint
                    onClick={() => onPrint(row)}
                    className="cursor-pointer text-gray-600 hover:text-gray-800"
                    title="Print"
                />
            )}
            
            {onMail && (
                <FaEnvelope
                    onClick={() => onMail(row)}
                    className="cursor-pointer text-purple-600 hover:text-purple-800"
                    title="Send Email"
                />
            )}
            
            {onRecordPayment && row.status !== 'Paid' && row.status !== 'Cancelled' && (
                <FaMoneyBillWave
                    onClick={() => onRecordPayment(row)}
                    className="cursor-pointer text-green-600 hover:text-green-800"
                    title="Record Payment"
                />
            )}
            
            {/* Custom Actions - Safe Implementation */}
            {safeCustomActions.map((action, index) => (
                <span
                    key={index}
                    onClick={() => action.onClick(row)}
                    className={`cursor-pointer ${action.className || 'text-gray-600 hover:text-gray-800'}`}
                    title={action.title}
                >
                    {action.icon}
                </span>
            ))}
        </div>
    );
};

export default ActionButtons;
