import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import { HiMenu } from "react-icons/hi"; // Add this import

function Navbar() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [headerActions, setHeaderActions] = useState({});
  
  // Add this new state
  const [isMobile, setIsMobile] = useState(false);

  // Add this new useEffect
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setHeaderActions({});
  }, [location.pathname]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleSidebarCollapse = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="font-inter bg-gray-50">
      <Sidebar
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        isSidebarCollapsed={isSidebarCollapsed}
        toggleSidebarCollapse={toggleSidebarCollapse}
        location={location}
      />

      {/* Add this mobile toggle button */}
      {isMobile && !isMobileMenuOpen && (
        <button
          onClick={toggleMobileMenu}
          className="fixed top-4 left-4 z-50 bg-gradient-to-r from-blue-600 to-purple-400 text-white p-3 rounded-lg shadow-lg md:hidden"
          aria-label="Open sidebar"
        >
          <HiMenu size={20} />
        </button>
      )}

      <main
        className={`transition-all duration-300 ease-in-out ${
          isSidebarCollapsed ? "md:pl-20" : "md:pl-60"
        }`}
      >
        <div className="w-full h-[calc(100vh-rem)] overflow-y-auto">
          <div>
            <Outlet context={{ setHeaderActions }} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default Navbar;
