import React, { useState, useEffect } from "react";

const AddEditCustomerModal = ({ isOpen, onClose, onSave, customerToEdit }) => {
  const initialState = {
    CustomerName: "",
    CustShortName: "",
    BusinessName: "",
    MobileNo: "",
    GSTNo: "",
    BillingAddress: "",
    ShippingAddress: "",
    Email: "",
    CreditLimit: "",
    PaymentTerms: "",
    Status: "Active",
  };

  const [formData, setFormData] = useState(initialState);
  const [isSameAddress, setIsSameAddress] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (customerToEdit) {
        // If editing, check if addresses are the same to pre-fill the checkbox
        const addressesMatch =
          customerToEdit.BillingAddress === customerToEdit.ShippingAddress &&
          customerToEdit.BillingAddress !== "";
        setIsSameAddress(addressesMatch);
        setFormData({ ...initialState, ...customerToEdit });
      } else {
        // Reset form and checkbox for new customer
        setFormData(initialState);
        setIsSameAddress(false);
      }
    }
  }, [customerToEdit, isOpen]);

  // Effect to sync shipping address when billing address changes AND checkbox is ticked
  useEffect(() => {
    if (isSameAddress) {
      setFormData((prev) => ({
        ...prev,
        ShippingAddress: prev.BillingAddress,
      }));
    }
  }, [formData.BillingAddress, isSameAddress]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // If user manually types in shipping address, uncheck the 'same as billing' box
    if (name === "ShippingAddress" && isSameAddress) {
      setIsSameAddress(false);
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSameAddressChange = (e) => {
    const isChecked = e.target.checked;
    setIsSameAddress(isChecked);
    if (isChecked) {
      setFormData((prev) => ({
        ...prev,
        ShippingAddress: prev.BillingAddress,
      }));
    }
  };

  const handleSave = () => {
    const requiredFields = ["CustomerName", "BusinessName", "MobileNo"];
    const emptyFields = requiredFields.filter((field) => !formData[field]);

    if (emptyFields.length > 0) {
      // Replaced alert with a more user-friendly modal/toast mechanism in a real app
      console.error(
        `Please fill all required fields: ${emptyFields.join(", ")}`
      );
      // In a real app, you'd show a toast notification here instead of an alert.
      alert(`Please fill all required fields: ${emptyFields.join(", ")}`);
      return;
    }

    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-purple-600 rounded-lg p-6 shadow-lg w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-6 gap-x-6 gap-y-4">
        <h2 className="md:col-span-6 text-xl text-white font-bold mb-2">
          {customerToEdit ? "Edit Customer" : "Add New Customer"}
        </h2>

        {/* Row 1 */}
        <div className="md:col-span-2">
          <label className="text-white font-semibold mb-1 block">
            Customer Name*
          </label>
          <input
            type="text"
            name="CustomerName"
            value={formData.CustomerName}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-white"
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-white font-semibold mb-1 block">
            Short Name
          </label>
          <input
            type="text"
            name="CustShortName"
            value={formData.CustShortName}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-white"
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-white font-semibold mb-1 block">
            Business Name*
          </label>
          <input
            type="text"
            name="BusinessName"
            value={formData.BusinessName}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-white"
          />
        </div>

        {/* Row 2 */}
        <div className="md:col-span-2">
          <label className="text-white font-semibold mb-1 block">
            Mobile No.*
          </label>
          <input
            type="text"
            name="MobileNo"
            value={formData.MobileNo}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-white"
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-white font-semibold mb-1 block">Email</label>
          <input
            type="email"
            name="Email"
            value={formData.Email}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-white"
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-white font-semibold mb-1 block">GST No.</label>
          <input
            type="text"
            name="GSTNo"
            value={formData.GSTNo}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-white"
          />
        </div>

        {/* Row 3 */}
        <div className="md:col-span-3">
          <label className="text-white font-semibold mb-1 block">
            Billing Address
          </label>
          <textarea
            name="BillingAddress"
            value={formData.BillingAddress}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-white"
            rows="2"
          ></textarea>
        </div>
        <div className="md:col-span-3">
          <div className="flex justify-between items-center mb-1">
            <label className="text-white font-semibold">Shipping Address</label>
            <div className="flex items-center gap-2 cursor-pointer">
              <input
                id="sameAsBilling"
                type="checkbox"
                checked={isSameAddress}
                onChange={handleSameAddressChange}
                className="h-4 w-4 accent-pink-500"
              />
              <label
                htmlFor="sameAsBilling"
                className="text-white text-sm select-none"
              >
                Same as Billing
              </label>
            </div>
          </div>
          <textarea
            name="ShippingAddress"
            value={formData.ShippingAddress}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-white disabled:bg-gray-200"
            rows="2"
            disabled={isSameAddress}
          ></textarea>
        </div>

        {/* Row 4 */}
        <div className="md:col-span-2">
          <label className="text-white font-semibold mb-1 block">
            Payment Terms
          </label>
          <input
            type="text"
            name="PaymentTerms"
            value={formData.PaymentTerms}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-white"
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-white font-semibold mb-1 block">
            Credit Limit
          </label>
          <input
            type="number"
            name="CreditLimit"
            value={formData.CreditLimit}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-white"
          />
        </div>
        {customerToEdit && (
          <div className="md:col-span-2">
            <label className="text-white font-semibold mb-1 block">
              Status
            </label>
            <select
              name="Status"
              value={formData.Status}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded bg-white"
            >
              <option value="Active">Active</option>
              <option value="Deactive">Deactive</option>
            </select>
          </div>
        )}

        {/* Action Buttons */}
        <div className="md:col-span-6 flex justify-end gap-3 mt-4">
          <button
            onClick={onClose}
            className="bg-gray-200 text-black px-4 py-2 cursor-pointer rounded hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="bg-[#025c42] text-white px-4 py-2 cursor-pointer rounded hover:bg-green-800 transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddEditCustomerModal;
