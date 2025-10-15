import React from "react";
import { useNavigate } from "react-router-dom";

const ProfilePanel = ({ onClose }) => {
  const navigate = useNavigate();

  // Logout handler
  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      // Clear auth tokens / admin info
      localStorage.removeItem("token");
      localStorage.removeItem("admin");

      // Redirect to login page
      navigate("/login");
    }
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Panel */}
      <div className="fixed top-0 right-0 w-80 h-full bg-white shadow-xl z-50 p-6 flex flex-col gap-6 transform transition-transform duration-300">
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-3">
          <h3 className="text-lg font-semibold text-gray-800">Admin Profile</h3>
          <button
            className="text-gray-400 hover:text-gray-700 transition"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {/* Avatar & Info */}
        <div className="flex flex-col items-center gap-3 mt-2">
          <div className="relative">
            <img
              src="https://i.pravatar.cc/100"
              alt="Admin"
              className="w-24 h-24 rounded-full border-2 border-indigo-500"
            />
            <span className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></span>
          </div>
          <h4 className="text-xl font-semibold text-gray-800">Rinki Sharma</h4>
          <p className="text-gray-500">Administrator</p>
        </div>

        {/* Menu Items */}
        <div className="mt-4 flex flex-col gap-2">
          <button className="flex items-center gap-2 p-3 rounded-lg hover:bg-indigo-50 transition text-gray-700 font-medium">
            Account Settings
          </button>
          <button className="flex items-center gap-2 p-3 rounded-lg hover:bg-indigo-50 transition text-gray-700 font-medium">
            Notifications
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 p-3 rounded-lg hover:bg-red-50 transition text-red-600 font-medium"
          >
            Logout
          </button>
        </div>

        {/* Optional Footer */}
        <div className="mt-auto text-center text-sm text-gray-400">
          &copy; 2025 CarRent
        </div>
      </div>
    </>
  );
};

export default ProfilePanel;
