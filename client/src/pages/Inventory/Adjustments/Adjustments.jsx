import React, { useState } from 'react';

const Adjustments = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [warehouse, setWarehouse] = useState('');
  const [reason, setReason] = useState('');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });

  // Sample data for demonstration
  const adjustments = [
    {
      id: 'ADJ-2025-0001',
      date: '2025-09-25',
      warehouse: 'Main Godown - Vatva GIDC',
      product: 'Steel Pipes - 2 inch',
      quantity: '-5 Pcs',
      reason: 'Damaged Goods',
      notes: 'Forklift damaged pipes during unloading',
      adjustedBy: 'Warehouse Manager'
    },
    {
      id: 'ADJ-2025-0002',
      date: '2025-09-24', 
      warehouse: 'Retail Shop - C.G. Road',
      product: 'PVC Fittings Set',
      quantity: '+3 Sets',
      reason: 'Stock Take Correction',
      notes: 'Found additional sets during monthly count',
      adjustedBy: 'Store Supervisor'
    },
    {
      id: 'ADJ-2025-0003',
      date: '2025-09-22',
      warehouse: 'Warehouse - Naroda',
      product: 'Electrical Cables - 10mm',
      quantity: '-2 Rolls',
      reason: 'Theft/Loss',
      notes: 'Missing from storage area, reported to security',
      adjustedBy: 'Security Officer'
    },
    {
      id: 'ADJ-2025-0004',
      date: '2025-09-21',
      warehouse: 'Main Godown - Vatva GIDC',
      product: 'Industrial Valves',
      quantity: '+1 Unit',
      reason: 'Found Stock',
      notes: 'Found in maintenance room during cleanup',
      adjustedBy: 'Maintenance Staff'
    }
  ];

  const warehouses = [
    'Main Godown - Vatva GIDC',
    'Retail Shop - C.G. Road',
    'Warehouse - Naroda',
    'Storage - Bopal',
    'Branch Office - Prahlad Nagar'
  ];

  const adjustmentReasons = [
    'Damaged Goods',
    'Stock Take Correction', 
    'Theft/Loss',
    'Found Stock',
    'Expired Items',
    'Quality Issues',
    'Other'
  ];

  const products = [
    { id: 'PROD-001', name: 'Steel Pipes - 2 inch', stock: 150 },
    { id: 'PROD-002', name: 'Electrical Cables - 10mm', stock: 200 },
    { id: 'PROD-003', name: 'PVC Fittings Set', stock: 75 },
    { id: 'PROD-004', name: 'Industrial Valves', stock: 30 },
    { id: 'PROD-005', name: 'Copper Wires - Bundle', stock: 120 }
  ];

  const [adjustmentForm, setAdjustmentForm] = useState({
    date: new Date().toISOString().split('T')[0],
    warehouse: '',
    reason: '',
    notes: '',
    items: [{ productId: '', productName: '', adjustmentType: '', quantity: '', currentStock: 0 }]
  });

  const handleAddItem = () => {
    setAdjustmentForm({
      ...adjustmentForm,
      items: [...adjustmentForm.items, { productId: '', productName: '', adjustmentType: '', quantity: '', currentStock: 0 }]
    });
  };

  const handleRemoveItem = (index) => {
    const newItems = adjustmentForm.items.filter((_, i) => i !== index);
    setAdjustmentForm({ ...adjustmentForm, items: newItems });
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...adjustmentForm.items];
    newItems[index][field] = value;
    
    if (field === 'productId') {
      const selectedProduct = products.find(p => p.id === value);
      if (selectedProduct) {
        newItems[index].productName = selectedProduct.name;
        newItems[index].currentStock = selectedProduct.stock;
      }
    }
    
    setAdjustmentForm({ ...adjustmentForm, items: newItems });
  };

  const getQuantityColor = (quantity) => {
    if (quantity.startsWith('+')) return 'text-green-600 font-medium';
    if (quantity.startsWith('-')) return 'text-red-600 font-medium';
    return 'text-gray-900 font-medium';
  };

  const getReasonColor = (reason) => {
    switch (reason) {
      case 'Damaged Goods': return 'bg-red-100 text-red-800 border-red-200';
      case 'Stock Take Correction': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Theft/Loss': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Found Stock': return 'bg-green-100 text-green-800 border-green-200';
      case 'Expired Items': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Quality Issues': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (showAddForm) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-semibold text-gray-900">New Stock Adjustment</h1>
                  <p className="text-sm text-gray-600 mt-1">Correct inventory records to match physical reality</p>
                </div>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  ← Back to Adjustments
                </button>
              </div>
            </div>
          </div>

          {/* Adjustment Form */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4">
              {/* Section 1: Header Details */}
              <div className="mb-8">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Adjustment Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Adjustment Date</label>
                    <input
                      type="date"
                      value={adjustmentForm.date}
                      onChange={(e) => setAdjustmentForm({ ...adjustmentForm, date: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Warehouse *</label>
                    <select
                      value={adjustmentForm.warehouse}
                      onChange={(e) => setAdjustmentForm({ ...adjustmentForm, warehouse: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select warehouse</option>
                      {warehouses.map((warehouse, index) => (
                        <option key={index} value={warehouse}>{warehouse}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Reason *</label>
                    <select
                      value={adjustmentForm.reason}
                      onChange={(e) => setAdjustmentForm({ ...adjustmentForm, reason: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select reason</option>
                      {adjustmentReasons.map((reason, index) => (
                        <option key={index} value={reason}>{reason}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes / Additional Details</label>
                  <textarea
                    value={adjustmentForm.notes}
                    onChange={(e) => setAdjustmentForm({ ...adjustmentForm, notes: e.target.value })}
                    rows={3}
                    placeholder="e.g., Forklift damaged one box during unloading, Found in maintenance room during cleanup"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Section 2: Items to Adjust */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">Items to Adjust</h3>
                  <button
                    onClick={handleAddItem}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    + Add Item
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border border-gray-300 rounded-md">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-b">Product</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-b">Current Stock</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-b">Adjustment Type</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-b">Quantity</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 border-b">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adjustmentForm.items.map((item, index) => (
                        <tr key={index} className="border-b">
                          <td className="px-4 py-3">
                            <select
                              value={item.productId}
                              onChange={(e) => handleItemChange(index, 'productId', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="">Select product</option>
                              {products.map((product) => (
                                <option key={product.id} value={product.id}>
                                  {product.name} ({product.id})
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-sm">
                              {item.currentStock > 0 ? (
                                <span className="text-gray-900 font-medium">{item.currentStock} units</span>
                              ) : (
                                <span className="text-gray-400">Select product first</span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <select
                              value={item.adjustmentType}
                              onChange={(e) => handleItemChange(index, 'adjustmentType', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="">Select type</option>
                              <option value="increase">Increase Stock</option>
                              <option value="decrease">Decrease Stock</option>
                            </select>
                          </td>
                          <td className="px-4 py-3">
                            <input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                              min="1"
                              placeholder="Enter quantity"
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <button
                              onClick={() => handleRemoveItem(index)}
                              className="text-red-600 hover:text-red-800 p-1"
                              disabled={adjustmentForm.items.length === 1}
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Section 3: Action Buttons */}
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setShowAddForm(false)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  Cancel
                </button>
                <button className="px-6 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500">
                  Save & Confirm Adjustment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">Stock Adjustments</h1>
                <p className="text-sm text-gray-600 mt-1">Correct inventory records and track manual stock changes</p>
              </div>
              <button
                onClick={() => setShowAddForm(true)}
                className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                + New Adjustment
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="px-6 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Search Adjustment ID / Product</label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by ID or product name..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Warehouse</label>
                <select
                  value={warehouse}
                  onChange={(e) => setWarehouse(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="">All warehouses</option>
                  {warehouses.map((warehouse, index) => (
                    <option key={index} value={warehouse}>{warehouse}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Reason</label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="">All reasons</option>
                  {adjustmentReasons.map((reason, index) => (
                    <option key={index} value={reason}>{reason}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
                <div className="flex gap-2">
                  <input
                    type="date"
                    value={dateRange.from}
                    onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <input
                    type="date"
                    value={dateRange.to}
                    onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Adjustments List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Adjustment ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Warehouse</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reason</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Adjusted By</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {adjustments.map((adjustment) => (
                  <tr key={adjustment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-orange-600">{adjustment.id}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{new Date(adjustment.date).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{adjustment.warehouse}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{adjustment.product}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`text-sm ${getQuantityColor(adjustment.quantity)}`}>
                        {adjustment.quantity}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getReasonColor(adjustment.reason)}`}>
                        {adjustment.reason}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{adjustment.adjustedBy}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-orange-600 hover:text-orange-800" title="View Details">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Adjustments</p>
                <p className="text-2xl font-semibold text-gray-900">4</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Stock Decreased</p>
                <p className="text-2xl font-semibold text-gray-900">2</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Stock Increased</p>
                <p className="text-2xl font-semibold text-gray-900">2</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">This Month</p>
                <p className="text-2xl font-semibold text-gray-900">4</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Adjustments;
