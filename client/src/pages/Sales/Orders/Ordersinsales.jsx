import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useOrderData } from "../../../hooks/useOrderData";
import ActionsHeader from "../../../components/common/ActionsHeader";
import OrderTable from "../../../components/order/OrderTable";

function Orders() {
  const {
    orders,
    isLoading,
    globalSearch,
    setGlobalSearch,
    statusFilter,
    setStatusFilter,
    deleteOrder,
  } = useOrderData();

  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    status: statusFilter || "All",
  });

  const filterConfig = {
    status: {
      default: "All",
      options: [
        { value: "All", label: "All Status" },
        { value: "Draft", label: "Draft" },
        { value: "Pending Approval", label: "Pending Approval" },
        { value: "Confirmed", label: "Confirmed" },
        { value: "Dispatched", label: "Dispatched" },
        { value: "Delivered", label: "Delivered" },
        { value: "Cancelled", label: "Cancelled" },
      ],
    },
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setStatusFilter(newFilters.status === "All" ? "" : newFilters.status);
  };

  const handleOpenAddPage = () => {
    navigate("/navbar/sales/orders/add");
  };

  const handleOpenEditPage = (order) => {
    navigate(`/navbar/sales/orders/edit/${order._id}`, {
      state: { order },
    });
  };

  const handleViewOrder = (order) => {
    alert(
      `Viewing Order Details:\n\n` +
        `Order No:    ${order.OrderNo}\n` +
        `Customer:    ${order.CustomerName}\n` +
        `Total:       ₹${order.GrandTotal.toLocaleString("en-IN")}\n` +
        `Status:      ${order.OrderStatus}`
    );
  };

  return (
    <div className="w-full h-screen bg-gray-100 flex flex-col">
      <ActionsHeader
        title="Sales Orders"
        searchPlaceholder="Search by order # or customer..."
        globalSearch={globalSearch}
        onGlobalSearchChange={setGlobalSearch}
        filterConfig={filterConfig}
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onAddItem={handleOpenAddPage}
      />
      <OrderTable
        orders={orders}
        isLoading={isLoading}
        onEdit={handleOpenEditPage}
        onDelete={deleteOrder}
        onView={handleViewOrder}
      />
    </div>
  );
}

export default Orders;
