// src/pages/Logout/Logout.jsx

import React from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear the entire local storage to remove the token and any other user data
    localStorage.clear();
    // Navigate back to the login screen
    navigate("/");
  };

  const handleCancel = () => {
    navigate(-1); // Go back to the previous page
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-[2px] bg-black/30">
        <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md text-center animate-fadeIn">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Logout Confirmation
          </h2>
          <p className="mb-8 text-gray-600">Are you sure you want to logout?</p>
          <div className="flex justify-center gap-6">
            <button
              className="px-6 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button
              className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition font-semibold"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Logout;