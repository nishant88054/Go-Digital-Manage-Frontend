import React from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

// Page and Component Imports
import Login from "@/pages/Login/Login.jsx";
import Signup from "@/pages/Login/Signup.jsx";
import ForgotPassword from "@/pages/Login/ForgotPassword.jsx";
import OTPInput from "@/pages/Login/OTPInput.jsx";

import Navbar from "@/components/layouts/Navbar.jsx";

import Dashboard from "@/pages/Dashboard/Dashboard.jsx";

import Ordersinsales from "@/pages/Sales/Orders/Ordersinsales.jsx";
import Dispatches from "@/pages/Sales/Dispatches/Dispatches.jsx";
import Invoices from "@/pages/Sales/Invoices/Invoices.jsx";
import Customers from "@/pages/Sales/Customers/Customers.jsx";
import AddEditCustomerPage from "@/pages/Sales/Customers/AddEditCustomerPage.jsx";
import AddEditOrderPage from "@/pages/Sales/Orders/AddEditOrderPage.jsx";

import Ordersinpurchases from "@/pages/Purchases/Orders/Ordersinpurchases.jsx";
import Suppliers from "@/pages/Purchases/Suppliers/Suppliers.jsx";
import Receipts from "@/pages/Purchases/Receipts/Receipts.jsx";

import Stock from "@/pages/Inventory/Stock/Stock.jsx";
import Transfers from "@/pages/Inventory/Transfers/Transfers.jsx";
import Adjustments from "@/pages/Inventory/Adjustments/Adjustments.jsx";

import Payments from "@/pages/Accounts/Payments/Payments.jsx";
import Ledgers from "@/pages/Accounts/Ledgers/Ledgers.jsx";

import Pandl from "@/pages/Financials/Pandl/Pandl.jsx";
import Balancesheet from "@/pages/Financials/Balancesheet/Balancesheet.jsx";
import Chartofaccounts from "@/pages/Financials/ChartofAccounts/Charts.jsx";
import Trialbalance from "@/pages/Financials/Trialbalance/Trialbalance.jsx";

import Attendance from "@/pages/HR/Attendance/Attendances.jsx";
import Employees from "@/pages/HR/Employees/Employee.jsx";
import Payroll from "@/pages/HR/Payroll/Payrolls.jsx";

import Recivables from "@/pages/Reports/Recivables/Recivable.jsx";
import Salesreports from "@/pages/Reports/SalesReports/Salesreports.jsx";
import StockReports from "@/pages/Reports/StockReports/StockReports.jsx";

import User from "@/pages/Master/Users/Users.jsx";
import Product from "@/pages/Master/Products/Product.jsx";
import Units from "@/pages/Master/Units/Units.jsx";
import Company from "@/pages/Master/Company/Company.jsx";
import Warehouse from "@/pages/Master/Warehouses/Warehouses.jsx";

import Logout from "@/pages/Logout/Logout.jsx";
import ProtectedRoute from "@/components/auth/ProtectedRoute.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      {/* PROTECTED ROUTES */}
      <Route
        path="/navbar"
        element={
          <ProtectedRoute>
            <Navbar />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="sales/orders" element={<Ordersinsales />} />
        <Route path="sales/orders/add" element={<AddEditOrderPage />} />
        <Route path="sales/orders/edit/:id" element={<AddEditOrderPage />} />
        <Route path="sales/dispatches" element={<Dispatches />} />
        <Route path="sales/customers" element={<Customers />} />
        <Route path="sales/invoices" element={<Invoices />} />
        <Route path="sales/customers/add" element={<AddEditCustomerPage />} />
        <Route
          path="sales/customers/edit/:id"
          element={<AddEditCustomerPage />}
        />

        <Route path="purchases/suppliers" element={<Suppliers />} />
        <Route
          path="purchases/ordersinpurchases"
          element={<Ordersinpurchases />}
        />
        <Route path="purchases/receipts" element={<Receipts />} />

        <Route path="inventory/stock" element={<Stock />} />
        <Route path="inventory/transfers" element={<Transfers />} />
        <Route path="inventory/adjustments" element={<Adjustments />} />

        <Route path="accounts/payments" element={<Payments />} />
        <Route path="accounts/ledgers" element={<Ledgers />} />

        <Route path="financials/pl" element={<Pandl />} />
        <Route path="financials/balance-sheet" element={<Balancesheet />} />
        <Route path="financials/trial-balance" element={<Trialbalance />} />
        <Route
          path="financials/chart-of-accounts"
          element={<Chartofaccounts />}
        />

        <Route path="hr/employees" element={<Employees />} />
        <Route path="hr/attendance" element={<Attendance />} />
        <Route path="hr/payroll" element={<Payroll />} />

        <Route path="reports/receivables" element={<Recivables />} />
        <Route path="reports/sales" element={<Salesreports />} />
        <Route path="reports/stockreports" element={<StockReports />} />

        <Route path="master/product" element={<Product />} />
        <Route path="master/users" element={<User />} />
        <Route path="master/stock" element={<Stock />} />
        <Route path="master/Warehouse" element={<Warehouse />} />
        <Route path="master/unit" element={<Units />} />
        <Route path="master/company" element={<Company />} />
      </Route>
      {/* PUBLIC ROUTES */}
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/logout" element={<Logout />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgotpassword" element={<ForgotPassword />} />
      <Route path="/otpinput" element={<OTPInput />} />
    </>
  )
);

const AppRoutes = () => {
  return <RouterProvider router={router} />;
};

export default AppRoutes;
