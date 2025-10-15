import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Car,
  Users,
  Calendar,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  MapPin,
  BarChart2,
  Settings,
  FileText,
} from "lucide-react";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const [carsDropdown, setCarsDropdown] = useState(false);
  const [bookingsDropdown, setBookingsDropdown] = useState(false);

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-20 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      <div
        className={`fixed top-20 left-0 h-[calc(100vh-5rem)] flex flex-col bg-gradient-to-b from-slate-800 to-slate-700 text-white transition-all duration-300 z-30 ${
          isOpen ? "w-64" : "w-20"
        }`}
      >
        {/* Sidebar Toggle Button */}
        <div className="flex items-center justify-between mb-8 p-3 relative">
          <div className="absolute top-0 right-[-12px] z-40">
            <button
              className="w-8 h-8 flex items-center justify-center text-white bg-slate-800 border border-gray-600 rounded-full hover:bg-slate-700 shadow-md transition-colors duration-200"
              onClick={toggleSidebar}
            >
              {isOpen ? (
                <ChevronLeft className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Dashboard */}
        <Link
          to="/dashboard"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-600 transition-all"
        >
          <Calendar className="w-5 h-5" />
          {isOpen && <span className="font-medium">Dashboard</span>}
        </Link>

        {/* Cars Dropdown */}
        <div className="mt-2">
          <div
            className="flex items-center justify-between gap-3 p-3 rounded-lg cursor-pointer hover:bg-slate-600 transition-all"
            onClick={() => setCarsDropdown(!carsDropdown)}
          >
            <div className="flex items-center gap-3">
              <Car className="w-5 h-5" />
              {isOpen && <span className="font-medium">Cars</span>}
            </div>
            {isOpen &&
              (carsDropdown ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              ))}
          </div>

          {carsDropdown && isOpen && (
            <div className="ml-6 mt-1 flex flex-col gap-1">
              <Link
                to="/dashboard/carsPage"
                className="p-2 rounded hover:bg-slate-600 cursor-pointer text-sm transition-all"
              >
                All Cars
              </Link>
              <Link
                to="/dashboard/add-car"
                className="p-2 rounded hover:bg-slate-600 cursor-pointer text-sm transition-all"
              >
                Add Car
              </Link>
              <Link
                to="/dashboard/car-categories"
                className="p-2 rounded hover:bg-slate-600 cursor-pointer text-sm transition-all"
              >
                Car Categories
              </Link>
            </div>
          )}
        </div>

        {/* Bookings Dropdown */}
        <div className="mt-2">
          <div
            className="flex items-center justify-between gap-3 p-3 rounded-lg cursor-pointer hover:bg-slate-600 transition-all"
            onClick={() => setBookingsDropdown(!bookingsDropdown)}
          >
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5" />
              {isOpen && <span className="font-medium">Bookings</span>}
            </div>
            {isOpen &&
              (bookingsDropdown ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              ))}
          </div>

          {bookingsDropdown && isOpen && (
            <div className="ml-6 mt-1 flex flex-col gap-1">
              <Link
                to="/dashboard/all-bookings"
                className="p-2 rounded hover:bg-slate-600 cursor-pointer text-sm transition-all"
              >
                All Bookings
              </Link>
              <Link
                to="/dashboard/pending-bookings"
                className="p-2 rounded hover:bg-slate-600 cursor-pointer text-sm transition-all"
              >
                Pending
              </Link>
              <Link
                to="/dashboard/confirmed-bookings"
                className="p-2 rounded hover:bg-slate-600 cursor-pointer text-sm transition-all"
              >
                Confirmed
              </Link>
            </div>
          )}
        </div>

        {/* Payments */}
        <Link
          to="/dashboard/payments"
          className="flex items-center gap-3 p-3 mt-2 rounded-lg hover:bg-slate-600 transition-all"
        >
          <CreditCard className="w-5 h-5" />
          {isOpen && <span className="font-medium">Payments</span>}
        </Link>

        {/* Users */}
        <Link
          to="/dashboard/users"
          className="flex items-center gap-3 p-3 mt-2 rounded-lg hover:bg-slate-600 transition-all"
        >
          <Users className="w-5 h-5" />
          {isOpen && <span className="font-medium">Users</span>}
        </Link>

        {/* Locations */}
        <Link
          to="/dashboard/locations"
          className="flex items-center gap-3 p-3 mt-2 rounded-lg hover:bg-slate-600 transition-all"
        >
          <MapPin className="w-5 h-5" />
          {isOpen && <span className="font-medium">Locations</span>}
        </Link>

        {/* Reports */}
        <Link
          to="/dashboard/reports"
          className="flex items-center gap-3 p-3 mt-2 rounded-lg hover:bg-slate-600 transition-all"
        >
          <BarChart2 className="w-5 h-5" />
          {isOpen && <span className="font-medium">Reports</span>}
        </Link>

        {/* Settings */}
        <Link
          to="/dashboard/settings"
          className="flex items-center gap-3 p-3 mt-2 rounded-lg hover:bg-slate-600 transition-all"
        >
          <Settings className="w-5 h-5" />
          {isOpen && <span className="font-medium">Settings</span>}
        </Link>
      </div>
    </>
  );
};

export default Sidebar;
