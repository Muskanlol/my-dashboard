import React from 'react';
import { FaBars, FaMoon } from 'react-icons/fa';

const Header = ({ onMenuClick }) => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer"
        >
          <FaBars className="text-gray-600" />
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-gray-800">𝓢𝓗</span>
          <span className="text-xs text-gray-400">Style planet</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer">
          <FaMoon className="text-gray-600" />
        </button>
        <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-6 h-6">
            <circle cx="50" cy="35" r="20" fill="#14b8a6" opacity="0.3" />
            <circle cx="30" cy="55" r="15" fill="#14b8a6" opacity="0.3" />
            <circle cx="70" cy="55" r="15" fill="#14b8a6" opacity="0.3" />
            <circle cx="50" cy="75" r="15" fill="#14b8a6" opacity="0.3" />
          </svg>
        </div>
      </div>
    </header>
  );
};

export default Header;