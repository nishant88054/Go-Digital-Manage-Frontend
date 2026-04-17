import React, { useState, useEffect, useMemo } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import * as orderService from "../../../api/orderService";
import * as customerService from "../../../api/customerService";
import * as productService from "../../../api/productService";
import ActionsHeader from "../../../components/common/ActionsHeader";


const debounce = (func, delay) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), delay);
  };
};


const AddEditOrderPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const isEditing = !!id;


  const [formData, setFormData] = useState(() => {
    const storedUser = localStorage.getItem("UserName");
    return {
      OrderNo: "",
      CustomerName: "",
      OrderDate: new Date().toISOString().split("T")[0],
      OrderStatus: "Pending Approval",
      Address: "",
      DueDate: "",
      SubTotal: 0,
      Discount: 0,
      Tax: 0,
      ShippingCost: 0,
      GrandTotal: 0,
      items: [],
      OrderDesc: "",
      LrNo: "",
      Transport: "",
      Remarks: "",
      Status: "Active",
      UserName: storedUser || "Error From local storage to store user",
    };
  });


  const [items, setItems] = useState([
    {
      id: 1,
      ProductId: "",
      ProductName: "",
      SKU: "",
      ProductQty: "",
      Price: "",
      Total: 0,
      CurStock: "",
      UOM: "",
    },
  ]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [productSearchTerms, setProductSearchTerms] = useState({});


  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const customersData = await customerService.fetchCustomers({ Status: "Active" });
        setCustomers(customersData);


        if (isEditing) {
          const orderData =
            location.state?.order || (await orderService.fetchOrderById(id));


          const processedItems = orderData.items.map((item, index) => ({
            ...item,
            id: index + 1, 
            productId: item.productId, 
          }));
          
          setItems(processedItems);

          setFormData({
            ...formData,
            ...orderData,
            OrderDate: orderData.OrderDate.split("T")[0],
            DueDate: orderData.DueDate?.split("T")[0] || "",
          });
        }
      } catch (error) {
        console.error("Failed to load data:", error);
        navigate("/navbar/sales/orders");
      } finally {
        setIsLoading(false);
      }
    };
    loadInitialData();
  }, [id, isEditing, location.state, navigate]);
  
  useEffect(() => {
    const subTotal = items.reduce((sum, item) => sum + (item.Total || 0), 0);
    const discount = parseFloat(formData.Discount) || 0;
    const tax = parseFloat(formData.Tax) || 0;
    const shipping = parseFloat(formData.ShippingCost) || 0;
    const grandTotal = subTotal - discount + tax + shipping;


    setFormData((prev) => ({
      ...prev,
      SubTotal: subTotal,
      GrandTotal: grandTotal,
    }));
  }, [items, formData.Discount, formData.Tax, formData.ShippingCost]);


  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };


  const handleItemChange = (itemId, field, value) => {
    const newItems = items.map((item) => {
      if (item.id === itemId) {
        const updatedItem = { ...item, [field]: value };
        if (field === "ProductQty" || field === "Price") {
          const qty = parseFloat(updatedItem.ProductQty) || 0;
          const price = parseFloat(updatedItem.Price) || 0;
          updatedItem.Total = qty * price;
        }
        return updatedItem;
      }
      return item;
    });
    setItems(newItems);
  };


 const handleProductSelect = (itemId, product) => {
    const newItems = items.map((item) =>
      item.id === itemId
        ? {
            ...item,
            productId: product._id,
            ProductId: product._id,
            ProductName: product.ProductName,
            SKU: product.SKU,
            Price: product.SellPrice || 0,
            UOM: product.UOM,
            CurStock: product.CurStock || 0,
            Total:
              (parseFloat(item.ProductQty) || 0) * (product.SellPrice || 0),
          }
        : item
    );
    setItems(newItems);
    setProductSearchTerms((prev) => ({ ...prev, [itemId]: "" }));
};


  const debouncedProductSearch = useMemo(
    () =>
      debounce((itemId, searchTerm) => {
        if (searchTerm) {
          productService
            .fetchProducts({ search: searchTerm, Status: "Active" })
            .then(setProducts)
            .catch((err) => console.error("Product search failed:", err));
        }
      }, 300),
    []
  );


  const handleProductSearchChange = (itemId, value) => {
    setProductSearchTerms((prev) => ({ ...prev, [itemId]: value }));
    handleItemChange(itemId, "ProductName", value);
    debouncedProductSearch(itemId, value);
  };


  const addNewItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        ProductId: "",
        ProductName: "",
        SKU: "",
        ProductQty: "",
        Price: "",
        Total: 0,
        CurStock: "",
        UOM: "",
      },
    ]);
  };


  const removeItem = (itemId) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  };


  const handleSave = async () => {
    if (!formData.CustomerName || !formData.OrderNo || items.length === 0) {
      alert("Please fill in Order No, select a customer, and add at least one item.");
      return;
    }
    // Validation to ensure every item is a selected product
    if (items.some(item => !item.productId)) {
        alert("Every item must be a selected product. Please remove any empty rows before saving.");
        return;
    }

    setIsLoading(true);

    try {
      if (isEditing) {
        // --- EDIT LOGIC ---
        const updatePayload = {
          ...formData,
          items: items.map(({ id, CurStock, ...rest }) => rest),
        };
        delete updatePayload._id;
        delete updatePayload.__v;
        await orderService.editOrder(id, updatePayload);
      } else {
        // --- CREATE LOGIC ---
        const createPayload = {
          ...formData,
          items: items.map(({ id, CurStock, ...rest }) => rest),
        };
        await orderService.addOrder(createPayload);
      }
      navigate("/navbar/sales/orders");
    } catch (error) {
      console.error("Failed to save order:", error);
      alert(
        `An error occurred while saving the order. Please check. Error: ${error.message}`
      );
    } finally {
      setIsLoading(false);
    }
  };


  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg font-semibold">Loading Order...</p>
      </div>
    );
  }


  return (
    <div className="w-full h-screen bg-gray-100 flex flex-col">
      <ActionsHeader
        title={
          isEditing ? `Edit Order #${formData.OrderNo}` : "Create New Order"
        }
      />
      <main className="flex-grow overflow-y-auto">
        <div className="bg-white rounded-lg p-6 shadow-md w-full space-y-6">
          {/* Header */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 border-b pb-6">
            <div>
              <label className="text-gray-700 font-semibold mb-1 block">
                Customer<span className="text-red-500">*</span>
              </label>
              <select
                name="CustomerName"
                value={formData.CustomerName}
                onChange={handleFormChange}
                className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300"
              >
                <option value="" disabled>
                  Select a Customer
                </option>
                {customers.map((c) => (
                  <option key={c._id} value={c.CustomerName}>
                    {c.CustomerName} ({c.BusinessName})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-gray-700 font-semibold mb-1 block">
                Order No<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="OrderNo"
                value={formData.OrderNo}
                onChange={handleFormChange}
                disabled={isEditing}
                className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300 disabled:bg-gray-200"
              />
            </div>
            <div>
              <label className="text-gray-700 font-semibold mb-1 block">
                Order Date
              </label>
              <input
                type="date"
                name="OrderDate"
                value={formData.OrderDate}
                onChange={handleFormChange}
                disabled={isEditing}
                className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300 disabled:bg-gray-200"
              />
            </div>


            {isEditing ? (
              <div>
                <label className="text-gray-700 font-semibold mb-1 block">
                  Order Status
                </label>
                <select
                  name="OrderStatus"
                  value={formData.OrderStatus}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300"
                >
                  <option value="Pending Approval">Pending Approval</option>
                  <option value="Confirmed">Confirmed</option>
                   <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            ) : (
              <div>
                <label className="text-gray-700 font-semibold mb-1 block">
                  Due Date
                </label>
                <input
                  type="date"
                  name="DueDate"
                  value={formData.DueDate}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300"
                />
              </div>
            )}
          </div>


          {/* Items Table */}
          <div className="space-y-2">
            <h3 className="font-semibold text-lg">Items</h3>
            {items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-12 gap-3 items-start p-2 border rounded-md"
              >
                <div className="col-span-12 md:col-span-4 relative">
                  <label className="text-xs font-medium text-gray-600">
                    Product
                  </label>
                  <input
                    type="text"
                    value={item.ProductName}
                    onChange={(e) =>
                      handleProductSearchChange(item.id, e.target.value)
                    }
                    placeholder="Search by name or SKU"
                    className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300 text-sm"
                  />
                  {productSearchTerms[item.id] && (
                    <div className="absolute z-10 w-full bg-white border shadow-lg max-h-48 overflow-y-auto">
                      {products.map((p) => (
                        <div
                          key={p._id}
                          onClick={() => handleProductSelect(item.id, p)}
                          className="p-2 hover:bg-gray-100 cursor-pointer"
                        >
                          <p className="font-semibold">{p.ProductName}</p>
                          <p className="text-xs text-gray-500">{p.SKU}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="text-xs text-gray-500 mt-1">
                    <span>SKU: {item.SKU || "N/A"}</span> |{" "}
                    <span>
                      Stock: {item.CurStock || "N/A"} {item.UOM}
                    </span>
                  </div>
                </div>
                <div className="col-span-4 md:col-span-2">
                  <label className="text-xs font-medium text-gray-600">
                    Quantity
                  </label>
                  <input
                    type="number"
                    value={item.ProductQty}
                    onChange={(e) =>
                      handleItemChange(item.id, "ProductQty", e.target.value)
                    }
                    className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300 text-sm"
                  />
                </div>
                <div className="col-span-4 md:col-span-2">
                  <label className="text-xs font-medium text-gray-600">
                    Price
                  </label>
                  <input
                    type="number"
                    value={item.Price}
                    onChange={(e) =>
                      handleItemChange(item.id, "Price", e.target.value)
                    }
                    className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300 text-sm"
                  />
                </div>
                <div className="col-span-4 md:col-span-2">
                  <label className="text-xs font-medium text-gray-600">
                    Total
                  </label>
                  <input
                    type="text"
                    value={`₹${(item.Total || 0).toLocaleString("en-IN")}`}
                    readOnly
                    className="w-full px-3 py-2 rounded bg-gray-100 border border-gray-300 text-sm"
                  />
                </div>
                <div className="col-span-12 md:col-span-2 flex items-end">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 hover:text-red-700 p-2"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <button
              onClick={addNewItem}
              className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
            >
              Add Item
            </button>
          </div>


    {/* Additional details */}
    <div className="flex flex-row pt-6 border-t">
          <div className="flex flex-col w-1/2 ">
            <div className="space-y-4">
              <div>
                <label className="text-gray-700 font-semibold mb-1 block">
                  Shipping Address
                </label>
                <textarea
                  name="Address"
                  value={formData.Address}
                  onChange={handleFormChange}
                  rows="2"
                  className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300"
                ></textarea>
              </div>
              {/* <div>
                <label className="text-gray-700 font-semibold mb-1 block">
                  Transport / Courier
                </label>
                <input
                  type="text"
                  name="Transport"
                  value={formData.Transport}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300"
                />
              </div>
              <div>
                <label className="text-gray-700 font-semibold mb-1 block">
                  LR No. / Tracking No.
                </label>
                <input
                  type="text"
                  name="LrNo"
                  value={formData.LrNo}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300"
                />
              </div> */}
              {isEditing && (
                <div>
                  <label className="text-gray-700 font-semibold mb-1 block">
                    Order Status (Active/Deactive)
                  </label>
                  <select
                    name="Status"
                    value={formData.Status}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300"
                  >
                    <option value="Active">Active</option>
                    <option value="Deactive">Deactive</option>
                  </select>
                </div>
              )}
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-gray-700 font-semibold mb-1 block">
                  Order Description
                </label>
                <textarea
                  name="OrderDesc"
                  value={formData.OrderDesc}
                  onChange={handleFormChange}
                  rows="2"
                  className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300"
                ></textarea>
              </div>
              <div>
                <label className="text-gray-700 font-semibold mb-1 block">
                  Remarks
                </label>
                <textarea
                  name="Remarks"
                  value={formData.Remarks}
                  onChange={handleFormChange}
                  rows="2"
                  className="w-full px-3 py-2 rounded bg-gray-50 border border-gray-300"
                ></textarea>
              </div>
            </div>
          </div>


          {/* Totals Section */}
          <div className="flex w-1/2 items-end justify-end mb-5 mr-5">
            <div className="w-full max-w-sm space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Subtotal:</span>
                <span className="font-semibold">
                  ₹{formData.SubTotal.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <label className="text-gray-600">Discount:</label>
                <input
                  type="number"
                  name="Discount"
                  value={formData.Discount}
                  onChange={handleFormChange}
                  className="w-1/2 px-2 py-1 rounded border border-gray-300 text-right"
                />
              </div>
              <div className="flex justify-between items-center">
                <label className="text-gray-600">Tax:</label>
                <input
                  type="number"
                  name="Tax"
                  value={formData.Tax}
                  onChange={handleFormChange}
                  className="w-1/2 px-2 py-1 rounded border border-gray-300 text-right"
                />
              </div>
              <div className="flex justify-between items-center">
                <label className="text-gray-600">Shipping:</label>
                <input
                  type="number"
                  name="ShippingCost"
                  value={formData.ShippingCost}
                  onChange={handleFormChange}
                  className="w-1/2 px-2 py-1 rounded border border-gray-300 text-right"
                />
              </div>
              <div className="flex justify-between items-center border-t pt-2 mt-2">
                <span className="font-bold text-lg">Grand Total:</span>
                <span className="font-bold text-lg">
                  ₹{formData.GrandTotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>
          
           </div>


          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              onClick={() => navigate("/navbar/sales/orders")}
              type="button"
              className="bg-gray-200 text-gray-800 font-semibold px-5 py-2 rounded hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              type="button"
              className="bg-purple-600 text-white font-semibold px-5 py-2 rounded hover:bg-purple-700"
            >
              {isEditing ? "Update Order" : "Save Order"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};


export default AddEditOrderPage;
