// src/components/layout/NavItem.jsx

import React from "react";

/**
 * A reusable navigation item component for the sidebar.
 * It adapts its appearance based on whether it's active, collapsed, or a sub-item.
 */
function NavItem({
  path,
  label,
  icon: Icon,
  sectionName,
  selectedSection,
  isCollapsed,
  isSubItem = false,
  onClick,
}) {
  const isActive = selectedSection === sectionName;

  // **FIXED**: Define active classes based on whether it's a sub-item or a main item
  const activeClasses = isSubItem
    ? "bg-blue-100 text-blue-800" // Light blue for active sub-items
    : "bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg text-white"; // Gradient for active main items

  const inactiveClasses = "hover:bg-blue-100";
  const containerClasses = isSubItem ? "mx-4 rounded-lg" : "mx-2 rounded-xl";

  const iconColor = isActive
    ? (isSubItem ? "text-blue-700" : "text-white")
    : "text-gray-600 group-hover:text-gray-800";
  
  const textColor = isActive
    ? (isSubItem ? "text-blue-800" : "text-white")
    : "text-gray-700 group-hover:text-gray-800";

  return (
    <li
      className={`cursor-pointer group transition-all duration-200 ease-in-out my-1 ${containerClasses} ${isActive ? activeClasses : inactiveClasses}`}
      onClick={() => onClick(path)}
      title={isCollapsed ? label : ""}
    >
      <div className={`flex items-center gap-3 p-3 ${isCollapsed ? 'justify-center' : (isSubItem ? 'px-3' : 'px-4')}`}>
        <Icon size={isSubItem ? 18 : 20} className={`transition-colors duration-200 ${iconColor}`} />
        
        {!isCollapsed && (
          <span className={`font-medium whitespace-nowrap transition-colors duration-200 ${textColor} ${isSubItem ? 'text-sm' : ''}`}>
            {label}
          </span>
        )}
      </div>
    </li>
  );
}

export default NavItem;