import React, { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';

const initialFormState = {
    SupplierName: "",
    ContactPerson: "",
    MobileNo: "",
    GSTNo: "",
    BillingAddress: "",
    City: "",
    Email: "",
    Website: "",
    BankDetails: {
        BankName: "",
        AccountNo: "",
        IFSC: ""
    },
    PaymentTerms: "",
    PrimaryItems: "",
    Status: "Active",
};

const SupplierFormModal = ({ isOpen, onClose, onSubmit, initialData }) => {
    const [formData, setFormData] = useState(initialFormState);

    useEffect(() => {
        // If initialData is provided (for editing), populate the form.
        // Otherwise, reset to the initial empty state (for adding).
        setFormData(initialData ? { ...initialFormState, ...initialData } : initialFormState);
    }, [initialData, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleBankDetailsChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            BankDetails: { ...prev.BankDetails, [name]: value }
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[95vh] flex flex-col">
                <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-lg">
                    <h3 className="text-xl font-bold text-gray-800">
                        {initialData ? 'Edit Supplier' : 'Add New Supplier'}
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-200">
                        <FaTimes size={20} />
                    </button>
                </div>
                
                <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6">
                    {/* Main Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField label="Supplier Name" name="SupplierName" value={formData.SupplierName} onChange={handleChange} required />
                        <InputField label="Contact Person" name="ContactPerson" value={formData.ContactPerson} onChange={handleChange} />
                        <InputField label="Mobile No" name="MobileNo" value={formData.MobileNo} onChange={handleChange} required />
                        <InputField label="GST No" name="GSTNo" value={formData.GSTNo} onChange={handleChange} />
                        <InputField label="Email Address" name="Email" type="email" value={formData.Email} onChange={handleChange} />
                        <InputField label="Website" name="Website" value={formData.Website} onChange={handleChange} />
                        <InputField label="City" name="City" value={formData.City} onChange={handleChange} />
                        <InputField label="Primary Items" name="PrimaryItems" value={formData.PrimaryItems} onChange={handleChange} placeholder="e.g., Cotton, Dyes" />
                    </div>
                    {/* Address */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Billing Address</label>
                        <textarea name="BillingAddress" value={formData.BillingAddress} onChange={handleChange} rows="3" className="w-full p-2 border rounded-md focus:ring-purple-500 focus:border-purple-500"></textarea>
                    </div>
                    {/* Bank Details */}
                    <fieldset className="border p-4 rounded-md">
                        <legend className="text-lg font-semibold text-gray-700 px-2">Bank Details</legend>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-2">
                            <InputField label="Bank Name" name="BankName" value={formData.BankDetails.BankName} onChange={handleBankDetailsChange} />
                            <InputField label="Account No" name="AccountNo" value={formData.BankDetails.AccountNo} onChange={handleBankDetailsChange} />
                            <InputField label="IFSC Code" name="IFSC" value={formData.BankDetails.IFSC} onChange={handleBankDetailsChange} />
                        </div>
                    </fieldset>
                    {/* Payment & Status */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField label="Payment Terms" name="PaymentTerms" value={formData.PaymentTerms} onChange={handleChange} placeholder="e.g., 30 Days Credit" />
                         <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                            <select name="Status" value={formData.Status} onChange={handleChange} className="w-full p-2 border rounded-md focus:ring-purple-500 focus:border-purple-500">
                                <option value="Active">Active</option>
                                <option value="Deactive">Deactive</option>
                            </select>
                        </div>
                    </div>

                    {/* Footer & Actions */}
                    <div className="pt-6 border-t flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">
                            Cancel
                        </button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700">
                            Save Supplier
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// Reusable Input Field Component
const InputField = ({ label, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <input {...props} className="w-full p-2 border rounded-md focus:ring-purple-500 focus:border-purple-500" />
    </div>
);

export default SupplierFormModal;
