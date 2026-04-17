// src/pages/User.jsx

import React, { useState, useEffect, useCallback } from "react";
import * as userService from "@/api/userService";
import ActionsHeader from "@/components/common/ActionsHeader";
import Table from "@/components/common/Table";
import Searchbar from "@/components/common/Searchbar";
import CommonFilters from "@/components/common/CommonFilters";
import AddEditUserModal from "@/components/user/AddEditUserModal";

function User() {
  // Core data states
  const [users, setUsers] = useState([]);
  const [units, setUnits] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Filter and Search states
  const [globalSearch, setGlobalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Active");
  const [departmentFilter, setDepartmentFilter] = useState("");

  const [isModalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [filters, setFilters] = useState({
    status: statusFilter || "All",
    department: departmentFilter || "",
  });

  // Fetch units once on initial load
  useEffect(() => {
    const getUnits = async () => {
      try {
        const unitsData = await userService.fetchUnits();
        setUnits(unitsData);
      } catch (err) {
        setError("Failed to fetch units.");
      }
    };
    getUnits();
  }, []);

  // Callback to fetch users from the API
  const fetchAndSetUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const queryParams = {
        search: globalSearch,
        Status: statusFilter,
        Department: departmentFilter,
      };

      // Remove empty filters
      Object.keys(queryParams).forEach(key => {
        if (!queryParams[key]) {
          delete queryParams[key];
        }
      });

      const usersData = await userService.fetchUsers(queryParams);
      setUsers(usersData);
    } catch (err) {
      setError("Failed to fetch users.");
      setUsers([]);
    } finally {
      setIsLoading(false);
    }
  }, [globalSearch, statusFilter, departmentFilter]);

  // Effect to re-fetch users when filters change
  useEffect(() => {
    fetchAndSetUsers();
  }, [fetchAndSetUsers]);

  // Handlers for CRUD operations that refresh data on success
  const addUser = async (userData) => {
    await userService.addUser(userData);
    fetchAndSetUsers();
  };

  const editUser = async (userData) => {
    const updatePayload = {
      UserName: userData.UserName,
      Department: userData.Department,
      MobileNo: userData.MobileNo,
      Status: userData.Status,
    };
    await userService.editUser(userData.UserId, updatePayload);
    fetchAndSetUsers();
  };

  const deleteUser = async (user) => {
    if (window.confirm(`Are you sure you want to deactivate ${user.UserName}?`)) {
      const userDataToUpdate = { Status: "Deactive" };
      await userService.editUser(user.UserId, userDataToUpdate);
      fetchAndSetUsers();
    }
  };

  const filterConfig = [
    {
      key: "status",
      type: "select",
      placeholder: "All Status",
      options: [
        { value: "All", label: "All Status" },
        { value: "Active", label: "Active" },
        { value: "Deactive", label: "Deactive" },
      ],
    },
    {
      key: "department",
      type: "select",
      placeholder: "All Departments",
      options: [
        { value: "", label: "All Departments" },
        { value: "Sales", label: "Sales" },
        { value: "Account", label: "Account" },
        { value: "Dispatch", label: "Dispatch" },
        { value: "Marketing", label: "Marketing" },
        { value: "Owner", label: "Owner" },
      ],
    },
  ];

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setStatusFilter(newFilters.status === "All" ? "" : newFilters.status);
    setDepartmentFilter(newFilters.department);
  };

  // Handler to open Add User modal
  const handleOpenAddModal = () => {
    alert("✨ You are a viewer of this project, not an authorized user.\n🚫 Adding new users is not allowed.");
    setEditingUser(null);
  };

  // Handler to open Edit User modal
  const handleOpenEditModal = (user) => {
    alert("🔒 Access Restricted!\nYou are a viewer of this project and do not have authority to edit users.");
  };

  const handleSaveUser = (userData) => {
    if (editingUser) {
      editUser(userData);
    } else {
      addUser(userData);
    }
  };

  const handleViewUser = (user) => {
    alert(
      `Viewing User Details:\n\n` +
      `Name:     ${user.UserName}\n` +
      `Mobile:   ${user.MobileNo}\n` +
      `Status:   ${user.Status}`
    );
  };



  const columns = [
    { header: "User Name", accessorKey: "UserName", width: "10rem" },
    { header: "Department", accessorKey: "Department", width: "8rem" },
    { header: "Email ID", accessorKey: "UserId", width: "14rem" },
    { header: "Mobile No.", accessorKey: "MobileNo", width: "10rem" },
    { header: "Status", accessorKey: "Status" },
  ];

  return (
    <div className="w-full h-screen bg-gray-100 flex flex-col">
      <ActionsHeader
        title="Users"
        onAddItem={handleOpenAddModal}
        showAddButton={true}
      />

      <div className="flex-1 flex flex-col p-1 bg-purple-100 overflow-hidden">
        {/* Top 20% Row: Searchbar (30%) and Filters (70%) */}
        <div className="flex items-center bg-purple-100 gap-4 mb-2 p-2">
          <div className="w-[70%]">
            <CommonFilters
              config={filterConfig}
              onChange={handleFiltersChange}
            />
          </div>
           <div className="w-[30%]">
            <Searchbar
              placeholder="Search users by name or mobile..."
              onChange={setGlobalSearch}
              defaultValue={globalSearch}
            />
          </div>
        </div>

        {/* Bottom 80%: Table */}
        <div className="w-full pb-4">
          <Table
            data={users}
            columns={columns}
            isLoading={isLoading}
            onEdit={handleOpenEditModal}
            onDelete={deleteUser}
            onView={handleViewUser}
            emptyStateMessage="No users found."
          />
        </div>
      </div>

      <AddEditUserModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveUser}
        userToEdit={editingUser}
        units={units}
      />
    </div>
  );
}

export default User;