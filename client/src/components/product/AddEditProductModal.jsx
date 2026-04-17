// src/components/product/AddEditProductModal.jsx

import React, { useState, useEffect } from 'react';

const AddEditProductModal = ({ isOpen, onClose, onSave, productToEdit }) => {
  const initialState = {
    ProductName: "",
    SKU: "",
    ProdDesc: "",
    UOM: "", // Set to empty to force a selection
    MinQty: "",
    CurStock: "",
    SellPrice: "",
    CostPrice: "",
    Status: "Active",
  };

  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (isOpen) {
      if (productToEdit) {
        // Merge states to ensure all keys are present even if productToEdit is partial
        setFormData({ ...initialState, ...productToEdit });
      } else {
        setFormData(initialState);
      }
    }
  }, [productToEdit, isOpen]); // Rerun effect when modal opens or product changes

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // Add validation to check for empty required fields before saving.
    const requiredFields = ['ProductName', 'SKU', 'UOM', 'SellPrice', 'CostPrice'];
    const emptyFields = requiredFields.filter(field => !formData[field]);

    if (emptyFields.length > 0) {
      alert(`Please fill all required fields: ${emptyFields.join(', ')}`);
      return; // Stop the function if validation fails
    }

    onSave(formData);
    onClose(); // Close the modal after saving
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-purple-600 rounded-lg p-6 shadow-lg w-full max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
        <h2 className="md:col-span-2 text-xl text-white font-bold mb-2">
          {productToEdit ? 'Edit Product' : 'Add New Product'}
        </h2>

        {/* --- Form Fields --- */}
        <div>
          <label className="text-white font-semibold mb-1 block">Product Name</label>
          <input type="text" name="ProductName" value={formData.ProductName} onChange={handleChange} className="w-full px-3 py-2 rounded bg-white" />
        </div>
        <div>
          <label className="text-white font-semibold mb-1 block">SKU</label>
          <input type="text" name="SKU" value={formData.SKU} onChange={handleChange} disabled={!!productToEdit} className={`w-full px-3 py-2 rounded bg-white ${productToEdit ? 'cursor-not-allowed bg-gray-200' : ''}`} />
        </div>
        <div>
          <label className="text-white font-semibold mb-1 block">UOM</label>
          <select name="UOM" value={formData.UOM} onChange={handleChange} className="w-full px-3 py-2 rounded bg-white">
            <option value="" disabled>Select UOM</option>
            <option value="pcs">Pieces (pcs)</option>
            <option value="kg">Kilogram (kg)</option>
            <option value="ltr">Liter (ltr)</option>
            <option value="mtr">Meter (mtr)</option>
            <option value="box">Box (box)</option>
          </select>
        </div>
        <div>
          <label className="text-white font-semibold mb-1 block">Selling Price</label>
          <input type="number" name="SellPrice" value={formData.SellPrice} onChange={handleChange} className="w-full px-3 py-2 rounded bg-white" />
        </div>
        <div>
          <label className="text-white font-semibold mb-1 block">Cost Price</label>
          <input type="number" name="CostPrice" value={formData.CostPrice} onChange={handleChange} className="w-full px-3 py-2 rounded bg-white" />
        </div>
        <div>
          <label className="text-white font-semibold mb-1 block">Current Stock</label>
          <input type="number" name="CurStock" value={formData.CurStock} onChange={handleChange} className="w-full px-3 py-2 rounded bg-white" />
        </div>
        <div>
          <label className="text-white font-semibold mb-1 block">Min. Qty</label>
          <input type="number" name="MinQty" value={formData.MinQty} onChange={handleChange} className="w-full px-3 py-2 rounded bg-white" />
        </div>
        {productToEdit && (
          <div>
            <label className="text-white font-semibold mb-1 block">Status</label>
            <select name="Status" value={formData.Status} onChange={handleChange} className="w-full px-3 py-2 rounded bg-white">
              <option value="Active">Active</option>
              <option value="Deactive">Deactive</option>
            </select>
          </div>
        )}
        <div className="md:col-span-2">
          <label className="text-white font-semibold mb-1 block">Description</label>
          <textarea name="ProdDesc" value={formData.ProdDesc} onChange={handleChange} className="w-full px-3 py-2 rounded bg-white" rows="3"></textarea>
        </div>

        {/* --- Action Buttons --- */}
        <div className="md:col-span-2 flex justify-end gap-3 mt-4">
          <button onClick={onClose} className="bg-gray-200 text-black px-4 py-2 cursor-pointer rounded">Cancel</button>
          <button onClick={handleSave} className="bg-[#025c42] text-white px-4 py-2 cursor-pointer rounded">Save</button>
        </div>
      </div>
    </div>
  );
};

export default AddEditProductModal;