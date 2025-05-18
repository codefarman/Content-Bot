import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import useClickOutside from "../../Hooks/useClickOutside";

function DropdownMenu({ userName, onLogout, }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useClickOutside(dropdownRef, () => setOpen(false));

  const toggleOpen = () => setOpen((o) => !o);

  return (
    <div className="relative" ref={dropdownRef}>
      <button onClick={toggleOpen} className="text-gray-400 border border-gray-400 rounded-full px-4 py-1 text-sm hover:text-white hover:border-white transition flex items-center">
        {userName}
        <svg
          className={`ml-2 h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : "rotate-0"}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <ul className="absolute right-0 mt-2 w-40 bg-black border border-gray-700 rounded-md shadow-lg text-sm text-gray-400 z-50">
          <li><Link to="/profile" className="block px-4 py-2 hover:bg-gray-700">🙍 My Profile</Link></li>
           <li><Link to="/admin" className="block px-4 py-2 hover:bg-gray-700">🛠️ Admin Panel</Link></li>
          <li><Link to="/setting" className="block px-4 py-2 hover:bg-gray-700">⚙️ Settings</Link></li>
          <li><button onClick={() => { onLogout(); setOpen(false); }} className="w-full text-left px-4 py-2 hover:bg-gray-700">🚪 Logout</button></li>
        </ul>
      )}
    </div>
  );
}

export default DropdownMenu;