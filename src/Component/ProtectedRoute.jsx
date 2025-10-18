// import React from 'react';
// import { Navigate } from 'react-router-dom';

// const ProtectedRoutes = ({ children }) => {
//   const token = localStorage.getItem('token'); // Get token from localStorage

//   if (!token) {
//     return <Navigate to="/" />; // Redirect to login if no token
//   }

//   return children; // If the token exists, render the protected route
// };

// export default ProtectedRoutes;

import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getCookie } from "../Utils/Cookies";

const ProtectedRoutes = ({ children }) => {
  const accessToken = getCookie("accessToken");
  const location = useLocation();

  if (!accessToken) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoutes;


// import React, { useContext } from "react";
// import { Navigate, Outlet } from "react-router-dom";
// import { getCookie } from "../Utils/Cookies";
// import Sidebar from "../Component/SideBar";
// import UserSidebar from "../Component/UserSidebar";
// import { SidebarContext } from "../Context/SidebarContext";

// const ProtectedRoutes = () => {
//   const accessToken = getCookie("accessToken");
//   const role = getCookie("role");
//   const { isSidebarOpen } = useContext(SidebarContext);

//   if (!accessToken || !role) {
//     return <Navigate to="/login" replace />;
//   }

//   const isAdmin = role === "Manager";
//   const isUser = ["Employee", "Intern", "Trainee", "Non-IT"].includes(role);
//   const mainContentMargin = isSidebarOpen ? "ml-52" : "ml-0 md:ml-10";

//   return (
//     <div className="flex min-h-screen">
//       {isAdmin && (
//         <div className="fixed h-full z-10">
//           <Sidebar />
//         </div>
//       )}
//       {isUser && (
//         <div className="fixed h-full z-10">
//           <UserSidebar />
//         </div>
//       )}
//       <div className={`flex-1 transition-all duration-300 ${mainContentMargin}`}>
//         <Outlet />
//       </div>
//     </div>
//   );
// };

// export default ProtectedRoutes;
