// src/components/units/AddEditUnitModal.jsx

import React, { useState, useEffect } from "react";

const AddEditUnitModal = ({ isOpen, onClose, onSave, unitToEdit }) => {
  const initialState = {
    UnitName: "",
    ShortCode: "",
    Status: "Active",
  };

  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (isOpen) {
      if (unitToEdit) {
        setFormData({ ...initialState, ...unitToEdit });
      } else {
        setFormData(initialState);
      }
    }
  }, [unitToEdit, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // Add validation for required fields
    if (!formData.UnitName || !formData.ShortCode) {
      alert("Please fill all required fields: Unit Name and Short Code.");
      return;
    }
    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-purple-600 rounded-lg p-6 shadow-lg w-full max-w-lg mx-auto text-white">
        <h2 className="text-xl font-bold mb-4">
          {unitToEdit ? "Edit Unit" : "Add New Unit"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="font-semibold mb-1 block">Unit Name</label>
            <input
              type="text"
              name="UnitName"
              value={formData.UnitName}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded bg-white text-black"
            />
          </div>
          <div>
            <label className="font-semibold mb-1 block">Short Code</label>
            <input
              type="text"
              name="ShortCode"
              value={formData.ShortCode}
              onChange={handleChange}
              disabled={!!unitToEdit}
              className={`w-full px-3 py-2 rounded bg-white text-black ${
                unitToEdit ? "cursor-not-allowed bg-gray-200" : ""
              }`}
            />
          </div>
          {unitToEdit && (
            <div className="md:col-span-2">
              <label className="font-semibold mb-1 block">Status</label>
              <select
                name="Status"
                value={formData.Status}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded bg-white text-black"
              >
                <option value="Active">Active</option>
                <option value="Deactive">Deactive</option>
              </select>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="bg-gray-200 text-black px-4 py-2 cursor-pointer rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="bg-[#025c42] text-white px-4 py-2 cursor-pointer rounded"
          >
            {unitToEdit ? "Update" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddEditUnitModal;
