// src/components/warehouse/AddEditWarehouseModal.jsx

import React, { useState, useEffect } from "react";
import BaseInput from "@/components/common/input/BaseInput";
import TextareaField from "@/components/common/input/TextareaField";
import SelectField from "@/components/common/input/SelectField";

const AddEditWarehouseModal = ({
  isOpen,
  onClose,
  onSave,
  warehouseToEdit,
}) => {
  const initialState = {
    Warehousename: "",
    Warehouseshortcode: "",
    WHDesc: "",
    Warehouseaddress: "",
    ContactPer: "",
    MobileNo: "",
    Status: "Active",
  };

  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (isOpen) {
      if (warehouseToEdit) {
        setFormData({ ...initialState, ...warehouseToEdit });
      } else {
        setFormData(initialState);
      }
    }
  }, [warehouseToEdit, isOpen]);

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    const requiredFields = [
      "Warehousename",
      "Warehouseshortcode",
      "Warehouseaddress",
    ];
    const emptyFields = requiredFields.filter((field) => !formData[field]);

    if (emptyFields.length > 0) {
      alert(`Please fill all required fields: ${emptyFields.join(", ")}`);
      return;
    }

    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-gray-200 rounded-lg p-6 shadow-lg w-full max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
        <h2 className="md:col-span-2 text-xl text-white font-bold mb-2">
          {warehouseToEdit ? "Edit Warehouse" : "Add New Warehouse"}
        </h2>

        {/* Form Fields */}
        <BaseInput
          label="Warehouse Name"
          name="Warehousename"
          placeholder="Enter Warehouse Name"
          value={formData.Warehousename}
          onChange={handleChange}
        />
        <BaseInput
          label="Warehouse Code"
          name="Warehouseshortcode"
          placeholder="Enter Warehouse Code"
          value={formData.Warehouseshortcode}
          onChange={handleChange}
          disabled={!!warehouseToEdit}
        />
        <div className="md:col-span-2">
          <BaseInput
            label="Warehouse Address"
            name="Warehouseaddress"
            placeholder="Enter Warehouse Address"
            value={formData.Warehouseaddress}
            onChange={handleChange}
          />
        </div>
        <BaseInput
          label="Contact Person"
          name="ContactPer"
          placeholder="Enter Contact Person"
          value={formData.ContactPer}
          onChange={handleChange}
        />
        <BaseInput
          label="Mobile No."
          name="MobileNo"
          placeholder="Enter Mobile No."
          value={formData.MobileNo}
          onChange={handleChange}
        />
        <div className="md:col-span-2">
          <TextareaField
            label="Description"
            name="WHDesc"
            placeholder="Enter Description"
            value={formData.WHDesc}
            onChange={handleChange}
            rows={2}
          />
        </div>
        {warehouseToEdit && (
          <div className="md:col-span-2">
            <SelectField
              label="Status"
              name="Status"
              placeholder="Select Status"
              value={formData.Status}
              onChange={handleChange}
              options={[
                { value: "Active", label: "Active" },
                { value: "Deactive", label: "Deactive" },
              ]}
            />
          </div>
        )}

        {/* Action Buttons */}
        <div className="md:col-span-2 flex justify-end gap-3 mt-4">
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
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddEditWarehouseModal;
