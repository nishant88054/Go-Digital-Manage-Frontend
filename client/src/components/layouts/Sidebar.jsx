import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import NavItem from "./NavItem"; // Assuming NavItem component is in the same folder

// --- 1. UPDATED ICON IMPORTS ---
import {
  FaTachometerAlt,
  FaShoppingCart,
  FaClipboardList,
  FaTruck,
  FaUserTie,
  FaFileInvoiceDollar,
  FaShoppingBag,
  FaTruckLoading,
  FaFileAlt,
  FaReceipt,
  FaBoxes,
  FaWarehouse,
  FaExchangeAlt,
  FaBalanceScale,
  FaWallet,
  FaMoneyCheckAlt,
  FaBook,
  FaChartLine,
  FaFileInvoice,
  FaBalanceScaleRight,
  FaListOl,
  FaRegListAlt,
  FaUserFriends,
  FaIdBadge,
  FaCalendarCheck,
  FaMoneyBillWave,
  FaChartPie,
  FaChartBar,
  FaClipboardCheck,
  FaCogs,
  FaCube,
  FaUsersCog,
  FaBuilding,
  FaChevronDown,
  FaChevronRight,
} from "react-icons/fa";
import { LuLayoutDashboard } from "react-icons/lu";
import { HiOutlineLogout, HiMenu } from "react-icons/hi";

// --- 2. NEW MENU CONFIGURATION ---
// This array defines the entire structure of the sidebar.
const menuConfig = [
  { name: "Dashboard", icon: FaTachometerAlt, path: "/navbar/dashboard" },
  {
    name: "Sales",
    icon: FaShoppingCart,
    children: [
      { name: "orders", icon: FaClipboardList, path: "/navbar/sales/orders" },
      { name: "Dispatches", icon: FaTruck, path: "/navbar/sales/dispatches" },
      { name: "Customers", icon: FaUserTie, path: "/navbar/sales/customers" },
      {
        name: "Invoices",
        icon: FaFileInvoiceDollar,
        path: "/navbar/sales/invoices",
      },
    ],
  },
  {
    name: "Purchases",
    icon: FaShoppingBag,
    children: [
      {
        name: "Suppliers",
        icon: FaTruckLoading,
        path: "/navbar/purchases/suppliers",
      },
      {
        name: "Orders",
        icon: FaFileAlt,
        path: "/navbar/purchases/ordersinpurchases",
      },
      { name: "Receipts", icon: FaReceipt, path: "/navbar/purchases/receipts" },
    ],
  },
  {
    name: "Inventory",
    icon: FaBoxes,
    children: [
      { name: "Stock", icon: FaWarehouse, path: "/navbar/inventory/stock" },
      {
        name: "Transfers",
        icon: FaExchangeAlt,
        path: "/navbar/inventory/transfers",
      },
      {
        name: "Adjustments",
        icon: FaBalanceScale,
        path: "/navbar/inventory/adjustments",
      },
    ],
  },
  {
    name: "Accounts",
    icon: FaWallet,
    children: [
      {
        name: "Payments",
        icon: FaMoneyCheckAlt,
        path: "/navbar/accounts/payments",
      },
      { name: "Ledgers", icon: FaBook, path: "/navbar/accounts/ledgers" },
    ],
  },
  {
    name: "Financials",
    icon: FaChartLine,
    children: [
      {
        name: "Profit & Loss",
        icon: FaFileInvoice,
        path: "/navbar/financials/pl",
      },
      {
        name: "Balance Sheet",
        icon: FaBalanceScaleRight,
        path: "/navbar/financials/balance-sheet",
      },
      {
        name: "Trial Balance",
        icon: FaListOl,
        path: "/navbar/financials/trial-balance",
      },
      {
        name: "Chart of Accounts",
        icon: FaRegListAlt,
        path: "/navbar/financials/chart-of-accounts",
      },
    ],
  },
  {
    name: "HR",
    icon: FaUserFriends,
    children: [
      { name: "Employees", icon: FaIdBadge, path: "/navbar/hr/employees" },
      {
        name: "Attendance",
        icon: FaCalendarCheck,
        path: "/navbar/hr/attendance",
      },
      { name: "Payroll", icon: FaMoneyBillWave, path: "/navbar/hr/payroll" },
    ],
  },
  {
    name: "Reports",
    icon: FaChartPie,
    children: [
      {
        name: "Sales Reports",
        icon: FaChartBar,
        path: "/navbar/reports/sales",
      },
      {
        name: "Stock Reports",
        icon: FaClipboardCheck,
        path: "/navbar/reports/stockreports",
      },
      {
        name: "Receivables",
        icon: FaFileAlt,
        path: "/navbar/reports/receivables",
      },
    ],
  },
  {
    name: "Master",
    icon: FaCogs,
    isOwnerOnly: false, // Custom flag to handle role-based access
    children: [
      { name: "Product", icon: FaCube, path: "/navbar/master/product" },
      { name: "Unit", icon: FaBalanceScale, path: "/navbar/master/unit" },
      {
        name: "Warehouse",
        icon: FaWarehouse,
        path: "/navbar/master/warehouse",
      },
      { name: "Users", icon: FaUsersCog, path: "/navbar/master/users" },
      { name: "Company", icon: FaBuilding, path: "/navbar/master/company" },
    ],
  },
];

// --- 3. HELPER OBJECTS (Auto-generated from menuConfig) ---
// Creates a flat map for easy lookup of path -> title, e.g., {"/navbar/dashboard": "Dashboard"}
const routeTitles = {};
// Creates a map to find a child's parent menu, e.g., {"Orders": "Sales"}
const parentMenus = {};

menuConfig.forEach((item) => {
  if (item.path) {
    routeTitles[item.path] = item.name;
  }
  if (item.children) {
    item.children.forEach((child) => {
      routeTitles[child.path] = child.name;
      parentMenus[child.name] = item.name;
    });
  }
});

function Sidebar({
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  isSidebarCollapsed,
  toggleSidebarCollapse,
  location,
}) {
  const navigate = useNavigate();
  const [userDepartment, setUserDepartment] = useState("");
  const [openMenus, setOpenMenus] = useState({});

  const isOwner = userDepartment === "Owner";

  // Determine the currently active section and its parent
  const selectedSection = routeTitles[location.pathname] || "Dashboard";
  const activeParentMenu = parentMenus[selectedSection];

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUserDepartment(userData.Department || "");
      } catch (error) {
        console.error("Error parsing user data:", error);
      }
    }
  }, []);

  // Effect to automatically open the parent menu of the active page
  useEffect(() => {
    if (activeParentMenu) {
      // Set only the active parent menu to be open, ensuring no others are.
      setOpenMenus({ [activeParentMenu]: true });
    }
  }, [activeParentMenu]);

  const handleNavigation = (path) => {
    navigate(path);
    if (window.innerWidth < 768) {
      setIsMobileMenuOpen(false);
    }
  };

  const toggleMenu = (menuName) => {
    setOpenMenus((prevOpenMenus) => {
      // If the clicked menu is already open, close it. Otherwise, open only the clicked menu.
      const isCurrentlyOpen = prevOpenMenus[menuName];
      return isCurrentlyOpen ? {} : { [menuName]: true };
    });
  };

  const renderNavItems = (items) => {
    return items.map((item) => {
      // Conditionally render Owner-only menus
      if (item.isOwnerOnly && !isOwner) {
        return null;
      }

      // If item has children, render a dropdown menu
      if (item.children) {
        const isParentMenuActive = activeParentMenu === item.name;
        return (
          <li key={item.name} className="mx-2 my-1">
            <div
              className={`cursor-pointer rounded-xl transition-all duration-200 ease-in-out ${
                isParentMenuActive
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                  : "hover:bg-blue-100 text-gray-700"
              }`}
              onClick={() => toggleMenu(item.name)}
            >
              <div className="flex items-center justify-between p-3 px-4">
                <div className="flex items-center gap-3">
                  <item.icon
                    size={20}
                    className={
                      isParentMenuActive ? "text-white" : "text-gray-600"
                    }
                  />
                  <span className="font-medium">{item.name}</span>
                </div>
                {openMenus[item.name] ? (
                  <FaChevronDown size={14} />
                ) : (
                  <FaChevronRight size={14} />
                )}
              </div>
            </div>
            <ul
              className={`ml-4 space-y-1 transition-all duration-300 ease-in-out overflow-hidden ${
                openMenus[item.name] ? "max-h-screen" : "max-h-0"
              }`}
            >
              {item.children.map((child) => (
                <NavItem
                  key={child.name}
                  path={child.path}
                  label={child.name}
                  icon={child.icon}
                  sectionName={child.name}
                  selectedSection={selectedSection}
                  isSubItem={true}
                  onClick={handleNavigation}
                />
              ))}
            </ul>
          </li>
        );
      }

      // If item is a direct link
      return (
        <NavItem
          key={item.path}
          path={item.path}
          label={item.name}
          icon={item.icon}
          sectionName={item.name}
          selectedSection={selectedSection}
          isCollapsed={isSidebarCollapsed}
          onClick={handleNavigation}
        />
      );
    });
  };

  // --- CORRECTED FUNCTION ---
  const renderCollapsedNavItems = (items) => {
    // Filter out owner-only items if the user is not an owner
    const visibleItems = items.filter(
      (item) => !(item.isOwnerOnly && !isOwner)
    );

    return visibleItems.map((item, index) => {
      // Get the items to render for this group (either the children or the item itself)
      const groupItems = item.children ? item.children : [item];

      return (
        // Use a React.Fragment to group the items and the separator
        <React.Fragment key={item.path || item.name}>
          {groupItems.map((child) => (
            <NavItem
              key={child.path}
              path={child.path}
              label={child.name}
              icon={child.icon}
              sectionName={child.name}
              selectedSection={selectedSection}
              isCollapsed={true}
              onClick={handleNavigation}
            />
          ))}

          {/* Add a separator line after each group, but not the very last one */}
          {index < visibleItems.length - 1 && (
            <li
              className="my-2 mx-auto w-10 border-t-2 border-purple-400"
              aria-hidden="true"
            ></li>
          )}
        </React.Fragment>
      );
    });
  };

  return (
    <>
      <aside
        className={`fixed top-0 left-0 h-full bg-white z-50
          transition-all duration-300 ease-in-out flex flex-col
          ${isSidebarCollapsed ? "w-20" : "w-60"}
          ${
            isMobileMenuOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }`}
      >
        <div
          className={`bg-gradient-to-r from-blue-600 to-purple-400 p-4 text-white flex items-center h-16 overflow-hidden flex-shrink-0 transition-all duration-300 ${
            isSidebarCollapsed ? "justify-center" : "justify-start gap-4"
          }`}
        >
          <button
            onClick={toggleSidebarCollapse}
            className="text-white hover:bg-white/20 cursor-pointer p-2 rounded-lg hidden md:block"
            aria-label="Toggle sidebar"
          >
            <HiMenu size={24} />
          </button>
          {!isSidebarCollapsed && (
            <div className="flex items-center gap-2">
              {/* <div className="w-10 h-10 bg-blue-800 bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0">
                <LuLayoutDashboard size={20} />
              </div> */}
              <h3 className="font-bold text-lg whitespace-nowrap">
                Business Portal
              </h3>
            </div>
          )}
        </div>

        <nav className="flex-grow overflow-y-auto pt-4 bg-purple-100 scrollbar-hide">
          <ul>
            {!isSidebarCollapsed
              ? renderNavItems(menuConfig)
              : renderCollapsedNavItems(menuConfig)}

            <li className="mx-4 my-4 border-t border-gray-200"></li>
            <NavItem
              path="/logout" // Assuming a logout path
              label="Logout"
              icon={HiOutlineLogout}
              sectionName="Logout"
              selectedSection={selectedSection}
              isCollapsed={isSidebarCollapsed}
              onClick={() => handleNavigation("/logout")} // Example logout navigation
            />
          </ul>
        </nav>
      </aside>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </>
  );
}

export default Sidebar;
