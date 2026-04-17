import { React, useState, useEffect } from 'react';

const AddEditUserModal = ({ isOpen, onClose, onSave, userToEdit }) => {
  const initialState = {
    UserName: "",
    UserId: "",
    Password: "",
    Department: "", // Keep this empty to work with the new placeholder
    MobileNo: "",
    Status: "Active",
  };

  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (userToEdit) {
      // FIX 3: Merge states for robustness to ensure all keys are present.
      setFormData({ ...initialState, ...userToEdit });
    } else {
      setFormData(initialState);
    }
  }, [userToEdit, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

 const handleSave = () => {
    // FIX: Add validation to check for empty required fields before saving.
    if (!userToEdit) { // This check only runs when ADDING a new user
      if (!formData.UserName || !formData.UserId || !formData.Password || !formData.Department) {
        alert("Please fill all required fields: User Name, Login ID, Password, and Department.");
        return; // Stop the function if validation fails
      }
    }

    onSave(formData);
    onClose(); // Close the modal after saving
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-purple-600 rounded-lg p-6 shadow-lg w-full max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
        <h2 className="md:col-span-2 text-xl text-white font-bold mb-2">
          {userToEdit ? 'Edit User' : 'Add New User'}
        </h2>

        {/* --- Form Fields --- */}
        <div>
          <label className="text-white font-semibold mb-1 block">User Name</label>
          <input
            type="text"
            name="UserName"
            value={formData.UserName}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-white"
          />
        </div>
        <div>
          <label className="text-white font-semibold mb-1 block">Mobile No.</label>
          <input
            type="text"
            name="MobileNo"
            value={formData.MobileNo}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-white"
          />
        </div>

         {!userToEdit && (
        <div>
          <label className="text-white font-semibold mb-1 block">Login ID</label>
          <input
            type="text"
            name="UserId"
            value={formData.UserId}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-white"
          />
        </div>
         )}

        {!userToEdit && (
          <div>
            <label className="text-white font-semibold mb-1 block">Password</label>
            <input
              type="password"
              name="Password"
              value={formData.Password}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded bg-white"
            />
          </div>
        )}

        <div>
          <label className="text-white font-semibold mb-1 block">Department</label>
          <select
            name="Department"
            value={formData.Department}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-white"
          >
            {/* FIX 1: Add a disabled placeholder to ensure a selection is made */}
            <option value="" disabled>Select a Department</option>
            <option value="Owner">Owner</option>
            <option value="Sales">Sales</option>
            <option value="Account">Account</option>
            <option value="Dispatch">Dispatch</option>
          </select>
        </div>

        {userToEdit && (
          <div>
            <label className="text-white font-semibold mb-1 block">Status</label>
            <select
              name="Status"
              value={formData.Status}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded bg-white border-1 border-black"
            >
              <option value="Active">Active</option>
              {/* CHANGE: Use "Deactive" as the value to match the backend API */}
              <option value="Deactive">Deactive</option>
            </select>
          </div>
        )}


        {/* --- Action Buttons --- */}
        <div className="md:col-span-2 flex justify-end gap-3 mt-4">
          <button onClick={onClose} className="bg-gray-200 text-black px-4 py-2 cursor-pointer rounded">
            Cancel
          </button>
          <button onClick={handleSave} className="bg-[#025c42] text-white px-4 py-2 cursor-pointer rounded">
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddEditUserModal;