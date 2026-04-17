// src/components/auth/ProtectedRoute.jsx

import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * Checks for an auth token in local storage.
 * If a token exists, it renders the child components.
 * If not, it redirects the user to the login page.
 */
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('authToken');

  if (!token) {
    // User is not authenticated, redirect to the login page
    return <Navigate to="/login" replace />;
  }

  // User is authenticated, render the requested component
  return children;
};

export default ProtectedRoute;