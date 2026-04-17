import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import * as customerService from "../../../api/customerService";
import ActionsHeader from "../../../components/common/ActionsHeader";

const AddEditCustomerPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const isEditing = !!id;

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
  const [isLoading, setIsLoading] = useState(isEditing);

  useEffect(() => {
    const loadCustomerData = async () => {
      try {
        const customerData = await customerService.fetchCustomerById(id);
        const addressesMatch =
          customerData.BillingAddress === customerData.ShippingAddress &&
          customerData.BillingAddress !== "";
        setIsSameAddress(addressesMatch);
        setFormData({ ...initialState, ...customerData });
      } catch (error) {
        console.error("Failed to fetch customer", error);
        navigate("/navbar/sales/customers"); // Redirect if customer not found
      } finally {
        setIsLoading(false);
      }
    };

    if (isEditing) {
      if (location.state?.customer) {
        const customerToEdit = location.state.customer;
        const addressesMatch =
          customerToEdit.BillingAddress === customerToEdit.ShippingAddress &&
          customerToEdit.BillingAddress !== "";
        setIsSameAddress(addressesMatch);
        setFormData({ ...initialState, ...customerToEdit });
        setIsLoading(false);
      } else {
        loadCustomerData();
      }
    } else {
      setIsLoading(false);
    }
  }, [id, isEditing, location.state, navigate]);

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

  const handleSave = async () => {
    const requiredFields = ["CustomerName", "BusinessName", "MobileNo"];
    if (requiredFields.some((field) => !formData[field])) {
      alert(
        `Please fill the required fields marked with *: Customer Name, Business Name, Mobile No.`
      );
      return;
    }

    setIsLoading(true);
    try {
      if (isEditing) {
        const { _id, ...updatePayload } = formData;
        await customerService.editCustomer(_id, updatePayload);
      } else {
        await customerService.addCustomer(formData);
      }
      navigate("/navbar/sales/customers");
    } catch (error) {
      alert("An error occurred while saving the customer. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/navbar/sales/customers");
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg font-semibold">Loading...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-screen bg-gray-200 flex flex-col">
      <ActionsHeader title={isEditing ? "Edit Customer" : "Add Customer"} />
      <main className="flex-grow overflow-y-auto">
        <div className="grid p-10 grid-cols-1 md:grid-cols-6 gap-x-6 gap-y-5">
          <div className="md:col-span-2">
            <label className="text-gray-700 font-semibold mb-1 block">
              Customer Name<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="CustomerName"
              value={formData.CustomerName}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-gray-700 font-semibold mb-1 block">
              Short Name
            </label>
            <input
              type="text"
              name="CustShortName"
              value={formData.CustShortName}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-gray-700 font-semibold mb-1 block">
              Business Name<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="BusinessName"
              value={formData.BusinessName}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-gray-700 font-semibold mb-1 block">
              Mobile No.<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="MobileNo"
              value={formData.MobileNo}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-gray-700 font-semibold mb-1 block">
              Email
            </label>
            <input
              type="email"
              name="Email"
              value={formData.Email}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-gray-700 font-semibold mb-1 block">
              GST No.
            </label>
            <input
              type="text"
              name="GSTNo"
              value={formData.GSTNo}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="md:col-span-3">
            <label className="text-gray-700 font-semibold mb-1 block">
              Billing Address
            </label>
            <textarea
              name="BillingAddress"
              value={formData.BillingAddress}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              rows="3"
            ></textarea>
          </div>
          <div className="md:col-span-3">
            <div className="flex justify-between items-center mb-1">
              <label className="text-gray-700 font-semibold">
                Shipping Address
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="sameAsBilling"
                  type="checkbox"
                  checked={isSameAddress}
                  onChange={handleSameAddressChange}
                  className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                />
                <label
                  htmlFor="sameAsBilling"
                  className="text-sm text-gray-600 select-none cursor-pointer"
                >
                  Same as Billing
                </label>
              </div>
            </div>
            <textarea
              name="ShippingAddress"
              value={formData.ShippingAddress}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:bg-gray-200"
              rows="3"
              disabled={isSameAddress}
            ></textarea>
          </div>
          <div className="md:col-span-2">
            <label className="text-gray-700 font-semibold mb-1 block">
              Payment Terms
            </label>
            <input
              type="text"
              name="PaymentTerms"
              value={formData.PaymentTerms}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-gray-700 font-semibold mb-1 block">
              Credit Limit
            </label>
            <input
              type="number"
              name="CreditLimit"
              value={formData.CreditLimit}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          {isEditing && (
            <div className="md:col-span-2">
              <label className="text-gray-700 font-semibold mb-1 block">
                Status
              </label>
              <select
                name="Status"
                value={formData.Status}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="Active">Active</option>
                <option value="Deactive">Deactive</option>
              </select>
            </div>
          )}
          <div className="md:col-span-6 flex justify-end gap-3 mt-6 pt-6 border-t">
            <button
              onClick={handleCancel}
              type="button"
              className="bg-gray-200 text-gray-800 font-semibold px-5 py-2 cursor-pointer rounded hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              type="button"
              className="bg-purple-600 text-white font-semibold px-5 py-2 cursor-pointer rounded hover:bg-purple-700 transition-colors"
            >
              Save Customer
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AddEditCustomerPage;
