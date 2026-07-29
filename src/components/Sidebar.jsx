import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaHome, 
  FaSitemap, 
  FaList, 
  FaPlus, 
  FaBox, 
  FaChevronDown, 
  FaChevronRight 
} from 'react-icons/fa';

const MenuItem = ({ icon, label, active, hasSubmenu, children }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <div
        onClick={() => hasSubmenu && setExpanded(!expanded)}
        className={`flex items-center px-4 py-3 mx-2 rounded-lg cursor-pointer transition-colors ${
          active ? 'text-teal-500' : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        <span className="text-sm">{icon}</span>
        <span className="ml-3 text-sm font-medium flex-1">{label}</span>
        {hasSubmenu && (
          <span className="text-xs">
            {expanded ? <FaChevronDown /> : <FaChevronRight />}
          </span>
        )}
      </div>
      {hasSubmenu && expanded && (
        <div className="ml-8">
          {children}
        </div>
      )}
    </div>
  );
};

const SubMenuItem = ({ icon, label }) => (
  <div className="flex items-center px-4 py-2 mx-2 rounded-lg cursor-pointer text-gray-500 hover:bg-gray-100 transition-colors">
    <span className="text-xs">{icon}</span>
    <span className="ml-3 text-sm">{label}</span>
  </div>
);

const Sidebar = ({ isOpen }) => {
  if (!isOpen) return null;

  return (
    <aside className="w-64 bg-gray-100 h-full flex flex-col border-r border-gray-200">
      <div className="p-6 text-center border-b border-gray-200">
        <div className="w-16 h-16 mx-auto rounded-full bg-teal-100 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-12 h-12">
            <circle cx="50" cy="35" r="20" fill="#14b8a6" opacity="0.3" />
            <circle cx="30" cy="55" r="15" fill="#14b8a6" opacity="0.3" />
            <circle cx="70" cy="55" r="15" fill="#14b8a6" opacity="0.3" />
            <circle cx="50" cy="75" r="15" fill="#14b8a6" opacity="0.3" />
          </svg>
        </div>
        <h3 className="mt-3 font-semibold text-gray-800">Emily Johnson</h3>
        <p className="text-sm text-gray-500">admin</p>
      </div>

        <nav className="flex-1 py-4">
        <MenuItem icon={<FaHome />} label="Dashboard" active={true} />
        
        <MenuItem icon={<FaSitemap />} label="Category" hasSubmenu={true}>
           <Link to="/catList">📋 Category List</Link><br></br>
           <Link to="/addCat"> ➕ Add Category</Link>

        </MenuItem>

        <MenuItem icon={<FaSitemap />} label="Product" hasSubmenu={true}>
           <Link to="/prodList">📋 Product List</Link><br></br>
           <Link to="/addProd"> ➕ Add Product</Link>

        </MenuItem>
      </nav>
    </aside>
  );
};

export default Sidebar;