import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCustomerData } from "../../../hooks/useCustomerData";
import ActionsHeader from "../../../components/common/ActionsHeader";
import CustomerTable from "../../../components/customer/CustomerTable";

function Customers() {
  const {
    customers,
    isLoading,
    globalSearch,
    setGlobalSearch,
    statusFilter,
    setStatusFilter,
    deleteCustomer,
  } = useCustomerData();

  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    status: statusFilter || "All",
  });

  const filterConfig = {
    status: {
      default: "All",
      options: [
        { value: "All", label: "All Status" },
        { value: "Active", label: "Active" },
        { value: "Deactive", label: "Deactive" },
      ],
    },
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setStatusFilter(newFilters.status === "All" ? "" : newFilters.status);
  };

  const handleOpenAddPage = () => {
    navigate("/navbar/sales/customers/add");
  };

  const handleOpenEditPage = (customer) => {
    // Pass customer data in state to avoid re-fetching on the edit page
    navigate(`/navbar/sales/customers/edit/${customer._id}`, {
      state: { customer },
    });
  };

  const handleViewCustomer = (customer) => {
    alert(
      `Viewing Customer Details:\n\n` +
        `Name:     ${customer.CustomerName}\n` +
        `Business: ${customer.BusinessName}\n` +
        `Mobile:   ${customer.MobileNo}\n` +
        `Status:   ${customer.Status}`
    );
  };

  return (
    <div className="w-full h-screen bg-gray-100 flex flex-col">
      <ActionsHeader
        title="Customers"
        searchPlaceholder="Search by name, business, mobile..."
        globalSearch={globalSearch}
        onGlobalSearchChange={setGlobalSearch}
        filterConfig={filterConfig}
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onAddItem={handleOpenAddPage}
      />
      <CustomerTable
        customers={customers}
        isLoading={isLoading}
        onEdit={handleOpenEditPage}
        onDelete={deleteCustomer}
        onView={handleViewCustomer}
      />
    </div>
  );
}

export default Customers;
