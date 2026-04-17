import React from 'react';
import { FaFilePdf, FaFileExcel, FaShare, FaCopy } from 'react-icons/fa';

/**
 * Predefined standard actions that can be easily imported and used
 */
export const createStandardActions = {
  // Export to PDF action
  exportPDF: (onExportPDF, title = "Export to PDF") => ({
    icon: <FaFilePdf />,
    onClick: onExportPDF,
    className: "text-red-600 hover:text-red-800",
    title
  }),

  // Export to Excel action  
  exportExcel: (onExportExcel, title = "Export to Excel") => ({
    icon: <FaFileExcel />,
    onClick: onExportExcel,
    className: "text-green-600 hover:text-green-800", 
    title
  }),

  // Share action
  share: (onShare, title = "Share") => ({
    icon: <FaShare />,
    onClick: onShare,
    className: "text-blue-600 hover:text-blue-800",
    title
  }),

  // Duplicate action
  duplicate: (onDuplicate, title = "Duplicate") => ({
    icon: <FaCopy />,
    onClick: onDuplicate,
    className: "text-gray-600 hover:text-gray-800",
    title
  })
};

export default createStandardActions;
