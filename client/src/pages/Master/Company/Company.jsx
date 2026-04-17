import React, { useState, useRef } from 'react';
import ActionsHeader from '../../../components/common/ActionsHeader';

const Company = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [logoPreview, setLogoPreview] = useState(null);
  const fileInputRef = useRef(null);

  // Sample company data - in real app this would come from API
  const [companyData, setCompanyData] = useState({
    companyName: 'Gurukrupa Enterprise',
    gstNumber: '24ABCDE1234F1Z5',
    address: 'Plot No. 123, GIDC Estate, Vatva, Ahmedabad - 382445, Gujarat, India',
    contactNumber: '+91 98765 43210',
    email: 'info@gurukrupaenterprise.com',
    website: 'www.gurukrupaenterprise.com',
    logo: null,
    // Bank details
    bankName: 'State Bank of India',
    accountNumber: '1234567890123456',
    ifscCode: 'SBIN0001234',
    branch: 'Vatva Branch, Ahmedabad',
    // Invoice terms
    invoiceTerms: `Payment Terms: Net 30 days
Interest @ 18% per annum will be charged on overdue amounts
Goods once sold will not be taken back
Subject to Ahmedabad jurisdiction
E. & O. E.`
  });

  const [editData, setEditData] = useState({ ...companyData });

  const handleEdit = () => {
    setIsEditing(true);
    setEditData({ ...companyData });
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData({ ...companyData });
    setLogoPreview(null);
  };

  const handleSave = () => {
    setCompanyData({ ...editData });
    setIsEditing(false);
    setLogoPreview(null);
    // Here you would typically save to your backend
    alert('Company details saved successfully!');
  };

  const handleInputChange = (field, value) => {
    setEditData({ ...editData, [field]: value });
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setLogoPreview(reader.result);
        setEditData({ ...editData, logo: file });
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <ActionsHeader
        title="Company Details"
        // searchPlaceholder="Search users by name or mobile..."
        // globalSearch={globalSearch}
        // onGlobalSearchChange={setGlobalSearch}
        // filterConfig={filterConfig}
        // filters={filters}
        // onFiltersChange={handleFiltersChange}
        // onAddItem={handleOpenAddModal}
        // isPlusIconRotated={isModalOpen}
      />
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">Company Profile</h1>
                <p className="text-sm text-gray-600 mt-1">
                  Manage your business information and branding details
                </p>
              </div>
              {!isEditing ? (
                <button
                  onClick={handleEdit}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  Edit Details
                </button>
              ) : (
                <div className="flex gap-3">
                  <button
                    onClick={handleCancel}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Company Details Form */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4">
            {/* Basic Company Information */}
            <div className="mb-8">
              <h3 className="text-lg font-medium text-gray-900 mb-6">Basic Information</h3>
              
              {/* Company Logo */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">Company Logo</label>
                <div className="flex items-center gap-4">
                  <div className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
                    {logoPreview || companyData.logo ? (
                      <img
                        src={logoPreview || companyData.logo}
                        alt="Company Logo"
                        className="w-full h-full object-contain rounded-lg"
                      />
                    ) : (
                      <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    )}
                  </div>
                  {isEditing && (
                    <div>
                      <button
                        type="button"
                        onClick={triggerFileInput}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        Change Logo
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleLogoChange}
                        className="hidden"
                      />
                      <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 2MB</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Company Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company Name *
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.companyName}
                      onChange={(e) => handleInputChange('companyName', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter company name"
                    />
                  ) : (
                    <p className="text-gray-900 py-2">{companyData.companyName}</p>
                  )}
                </div>

                {/* GST Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    GST Number *
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.gstNumber}
                      onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter GST number"
                    />
                  ) : (
                    <p className="text-gray-900 py-2 font-mono">{companyData.gstNumber}</p>
                  )}
                </div>

                {/* Contact Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Number *
                  </label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={editData.contactNumber}
                      onChange={(e) => handleInputChange('contactNumber', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter contact number"
                    />
                  ) : (
                    <p className="text-gray-900 py-2">{companyData.contactNumber}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={editData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter email address"
                    />
                  ) : (
                    <p className="text-gray-900 py-2">{companyData.email}</p>
                  )}
                </div>

                {/* Website */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Website
                  </label>
                  {isEditing ? (
                    <input
                      type="url"
                      value={editData.website}
                      onChange={(e) => handleInputChange('website', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter website URL"
                    />
                  ) : (
                    <p className="text-gray-900 py-2">
                      {companyData.website && (
                        <a href={`https://${companyData.website}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                          {companyData.website}
                        </a>
                      )}
                    </p>
                  )}
                </div>
              </div>

              {/* Address */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Address *
                </label>
                {isEditing ? (
                  <textarea
                    value={editData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter complete address"
                  />
                ) : (
                  <p className="text-gray-900 py-2 whitespace-pre-line">{companyData.address}</p>
                )}
              </div>
            </div>

            {/* Bank Details */}
            <div className="mb-8 border-t border-gray-200 pt-8">
              <h3 className="text-lg font-medium text-gray-900 mb-6">Bank Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Bank Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bank Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.bankName}
                      onChange={(e) => handleInputChange('bankName', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter bank name"
                    />
                  ) : (
                    <p className="text-gray-900 py-2">{companyData.bankName}</p>
                  )}
                </div>

                {/* Account Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Account Number
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.accountNumber}
                      onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter account number"
                    />
                  ) : (
                    <p className="text-gray-900 py-2 font-mono">{companyData.accountNumber}</p>
                  )}
                </div>

                {/* IFSC Code */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    IFSC Code
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.ifscCode}
                      onChange={(e) => handleInputChange('ifscCode', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter IFSC code"
                    />
                  ) : (
                    <p className="text-gray-900 py-2 font-mono">{companyData.ifscCode}</p>
                  )}
                </div>

                {/* Branch */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Branch
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.branch}
                      onChange={(e) => handleInputChange('branch', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter branch name"
                    />
                  ) : (
                    <p className="text-gray-900 py-2">{companyData.branch}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Invoice Terms & Conditions */}
            <div className="border-t border-gray-200 pt-8">
              <h3 className="text-lg font-medium text-gray-900 mb-6">Invoice Terms & Conditions</h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Default Terms & Conditions
                </label>
                <p className="text-sm text-gray-600 mb-3">
                  These terms will be automatically added to all your invoices
                </p>
                {isEditing ? (
                  <textarea
                    value={editData.invoiceTerms}
                    onChange={(e) => handleInputChange('invoiceTerms', e.target.value)}
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter default terms and conditions for invoices"
                  />
                ) : (
                  <div className="bg-gray-50 p-4 rounded-md border">
                    <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans">
                      {companyData.invoiceTerms}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Preview Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mt-6">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Document Preview</h3>
            <p className="text-sm text-gray-600 mt-1">
              This is how your company information will appear on invoices and other documents
            </p>
          </div>
          <div className="px-6 py-4">
            <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  {(logoPreview || companyData.logo) && (
                    <div className="w-16 h-16 bg-white rounded-lg p-2">
                      <img
                        src={logoPreview || companyData.logo}
                        alt="Company Logo"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">
                      {isEditing ? editData.companyName : companyData.companyName}
                    </h4>
                    <p className="text-sm text-gray-600">
                      GST: {isEditing ? editData.gstNumber : companyData.gstNumber}
                    </p>
                  </div>
                </div>
              </div>
              <div className="text-sm text-gray-700">
                <p className="whitespace-pre-line mb-2">
                  {isEditing ? editData.address : companyData.address}
                </p>
                <p>Phone: {isEditing ? editData.contactNumber : companyData.contactNumber}</p>
                <p>Email: {isEditing ? editData.email : companyData.email}</p>
                {(isEditing ? editData.website : companyData.website) && (
                  <p>Website: {isEditing ? editData.website : companyData.website}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Company;
