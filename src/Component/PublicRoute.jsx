// import React from "react";
// import { Navigate, useLocation } from "react-router-dom";
// import { getCookie } from "../Utils/Cookies";

// const PublicRoute = ({ children }) => {
//   const accessToken = getCookie("accessToken");
//   const location = useLocation();

//   if (accessToken) {
//     return <Navigate to="/login" state={{ from: location }} replace />;
//   }

//   return children;
// };

// export default PublicRoute;


import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getCookie } from "../Utils/Cookies";

const PublicRoute = ({ children }) => {
  const accessToken = getCookie("accessToken");
  const location = useLocation();

  if (accessToken) {
    // Redirect authenticated users to dashboard (or any protected route)
    
    // return <Navigate to="/employeeData" state={{ from: location }} replace />;
  }

  // If not authenticated, show the public page (like login or signup)
  return children;
};

export default PublicRoute;