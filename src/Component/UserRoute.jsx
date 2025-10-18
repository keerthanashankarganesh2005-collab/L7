// src/Component/UserRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { getCookie } from "../Utils/Cookies";

const allowedRoles = ["IT", "Intern", "Trainee", "Non-IT"];

const UserRoute = () => {
  const token = getCookie("accessToken");
  const role = getCookie("role");

  if (!token || !role) {
    // Not logged in
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(role)) {
    // Logged in but invalid role
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default UserRoute;
