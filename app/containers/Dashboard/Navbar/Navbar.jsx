import React, { useState, useEffect, useRef } from 'react';
import { FiUser, FiSettings, FiLogOut } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import logo from '@/assets/logo.png'; // ✅ Replace with your logo path

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const timeoutRef = useRef(null);
  const navigate = useNavigate();

  // ⏱ Auto-close dropdown after inactivity
  const resetTimer = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setDropdownOpen(false), 8000); // 8 seconds
  };

  // 🧭 Logout handler
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    sessionStorage.clear();
    navigate('/login');
    setDropdownOpen(false);
  };

  // Navigation handlers
  const handleProfile = () => {
    navigate('/profile');
    setDropdownOpen(false);
  };

  const handleSettings = () => {
    navigate('/settings');
    setDropdownOpen(false);
  };

  // When dropdown opens, start inactivity timer
  useEffect(() => {
    if (dropdownOpen) resetTimer();
    return () => clearTimeout(timeoutRef.current);
  }, [dropdownOpen]);

  // 🖱 Reset timer on user activity
  const handleUserActivity = () => {
    if (dropdownOpen) resetTimer();
  };

  // ❌ Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        dropdownOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);

    // Close on ESC key
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen]);

  return (
    <nav className="relative bg-white shadow-md px-6 h-20 flex items-center justify-between">
      {/* 🏷️ Logo and Title */}
      <div className="flex items-center gap-2">
        <img src={logo} alt="Logo" className="h-12 w-auto object-contain" />
      
      </div>

      {/* 👤 User Dropdown */}
      <div
        className="relative"
        ref={dropdownRef}
        onMouseMove={handleUserActivity}
        onKeyDown={handleUserActivity}
      >
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-2 px-4 py-2 rounded-md hover:bg-gray-100 transition"
          aria-expanded={dropdownOpen}
          aria-haspopup="true"
        >
          <FiUser size={22} className="text-indigo-700" />
          <svg
            className={`w-4 h-4 text-gray-600 transition-transform duration-300 ${
              dropdownOpen ? 'rotate-180' : 'rotate-0'
            }`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {/* Dropdown Menu */}
        {dropdownOpen && (
          <div
            className={`absolute right-0 mt-3 w-44 bg-white rounded-md shadow-lg border border-gray-100 z-50 
      transition-all duration-200 ease-out transform scale-100 opacity-100`}
            onMouseMove={handleUserActivity}
            onKeyDown={handleUserActivity}
            tabIndex={0}
          >
            <ul className="text-gray-700 text-sm">
              <li>
                <button
                  onClick={handleProfile}
                  className="flex items-center w-full text-left px-4 py-2 hover:bg-gray-100 transition"
                >
                  <FiUser className="mr-2 text-indigo-600" size={16} /> Profile
                </button>
              </li>
              <li>
                <button
                  onClick={handleSettings}
                  className="flex items-center w-full text-left px-4 py-2 hover:bg-gray-100 transition"
                >
                  <FiSettings className="mr-2 text-indigo-600" size={16} />{' '}
                  Settings
                </button>
              </li>
              <li className="border-t border-gray-200">
                <button
                  onClick={handleLogout}
                  className="flex items-center w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 transition"
                >
                  <FiLogOut className="mr-2" size={16} /> Logout
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
