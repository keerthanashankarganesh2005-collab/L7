import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { getCookie } from '../Utils/Cookies';

const AdminRoute = () => {
  const token = getCookie("accessToken");
  const role = getCookie("role");

  // Not logged in
  if (!token || !role) {
    return <Navigate to="/login" replace />;
  }

  // Logged in but not admin
  if (role !== "Manager") {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default AdminRoute;
