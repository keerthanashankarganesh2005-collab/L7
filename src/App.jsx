import React, { createContext, useContext, useState } from "react";
import { Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import { getCookie } from './Utils/Cookies';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Components and Routes:
import Sidebar from "./Component/SideBar";
import UserSidebar from "./Component/UserSidebar";
import PublicRoute from "./Component/PublicRoute";
import AdminRoute from "./Component/AdminRoute";
import UserRoute from "./Component/UserRoute";
import Unauthorized from "./Pages/ErrorPage/unauthorised";
import LoginPage from "./Pages/LoginPage/LoginPage";
import ForgotPassword from "./Pages/ForgotPassword/Forgot password";
import EmployeeRegistration from "./Pages/UserRegistration/EmployeeRegistration";
import NotFound from "./Pages/ErrorPage/NotFound";
import Dashboard from "./Pages/AdminTable/AdminDashboard";
import EmployeeData from "./Pages/AdminTable/Employeedata";
import TraineeData from "./Pages/AdminTable/TraineeData";
import InternData from "./Pages/AdminTable/InternData";
import NonITData from "./Pages/AdminTable/nonIt";
import EditUserForm from "./Pages/CurdForEmployee/EditButton";
import UserClockin from "./Pages/AdminTable/UserClockin";
import LeaveManagement from "./Pages/AdminTable/LeaveManagement";
import AssignTaskPage from "./Pages/AdminTable/AssignTask";
import AdminTaskList from "./Pages/AdminTable/userTaskUpdates";
import LeaveForm from "./Pages/LeaveForm/LeaveForm";
import LeaveHistory from "./Pages/LeaveForm/LeaveHistory";
import ClockInOut from "./Pages/Clockin/Clockin";
import ClockHistoryPage from "./Pages/Clockin/ClockinHistory";
import NotClockedTable from "./Pages/AdminTable/PendingClockInOut";
import DateRangePicker from "./Component/DateRangePicker";
import AddUserData from "./Pages/CurdForEmployee/AddUserData";
import AddTask from "./Pages/Clockin/AddTask";
import RoleManagement from "./Role/RoleManagement";
import RoleList from "./Role/AllRoles";
import EditRole from "./Role/EditRoleType";

// Sidebar context:
export const SidebarContext = createContext({
  isSidebarOpen: true,
  setIsSidebarOpen: () => { },
});

// Layout component for protected routes:
const ProtectedLayout = () => {
  const role = getCookie("role");
  const { isSidebarOpen } = useContext(SidebarContext);

  const isAdmin = role === "Manager";
  const isUser = ["IT", "Intern", "Trainee", "Non-IT"].includes(role);

  return (
    <div className="flex">
      {/* Sidebar: Fixed and overlays on mobile, pushes content on desktop */}
      {isAdmin && (
        <div className="fixed z-50">
          <Sidebar />
        </div>
      )}
      {isUser && (
        <div className="fixed z-50">
          <UserSidebar />
        </div>
      )}

      {/* Main content */}
      <div
        className={`
          flex-1 transition-all duration-300 
          ${isSidebarOpen ? "md:ml-[13rem]" : "md:ml-[2.5rem]"}
          ml-0
        `}
      >
        <Outlet />
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};


// Wrapper component to guard protected layout:
const ProtectedRoutesWrapper = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const accessToken = getCookie("accessToken");
  const role = getCookie("role");
  const location = useLocation();

  // Only redirect if the current path is not already login to avoid loops
  if (!accessToken || !role) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    <SidebarContext.Provider value={{ isSidebarOpen, setIsSidebarOpen }}>
      <ProtectedLayout />
    </SidebarContext.Provider>
  );
};

const RouterElements = () => {
  return (
    <Routes>
      <Route index element={<LoginRedirector />} />

      {/* Public Routes */}
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/employeeRegister" element={<PublicRoute><EmployeeRegistration /></PublicRoute>} />
      <Route path="/forgotpassword" element={<PublicRoute><ForgotPassword /></PublicRoute>} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoutesWrapper />}>
        <Route element={<AdminRoute />}>
          <Route path="/adminDashboard" element={<Dashboard />} />
          <Route path="/staffData" element={<EmployeeData />} />
          <Route path="/trainees" element={<TraineeData />} />
          <Route path="/interns" element={<InternData />} />
          <Route path="/nonIT" element={<NonITData />} />
          <Route path="/edit/:id" element={<EditUserForm />} />
          <Route path="/userClockinData" element={<UserClockin />} />
          <Route path="/leaveManagement" element={<LeaveManagement />} />
          <Route path="/assignProject" element={<AssignTaskPage />} />
          <Route path="/clockApproval" element={<NotClockedTable />} />
          <Route path="/userTaskUpdate" element={<AdminTaskList />} />
          <Route path="/addUserData" element={<AddUserData />} />
          {/* role access */}
          <Route path="/roleManagement" element={<RoleManagement />} />
          <Route path="/roleList" element={<RoleList />} />
          <Route path="edit-role/:id" element={<EditRole />} />
        </Route>

        <Route path="/daterange" element={<DateRangePicker />} />

        <Route element={<UserRoute />}>
          <Route path="/leaveform" element={<LeaveForm />} />
          <Route path="/leaveHistory" element={<LeaveHistory />} />
          <Route path="/clockin" element={<ClockInOut />} />
          <Route path="/clockHistory" element={<ClockHistoryPage />} />
          <Route path="/userAddTask" element={<AddTask />} />
        </Route>
      </Route>

      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

// Initial logic at root path:
const LoginRedirector = () => {
  const token = getCookie("accessToken");
  const role = getCookie("role");

  if (!token || !role) {
    return <Navigate to="/login" replace />;
  }
  if (role === "Manager") {
    return <Navigate to="/adminDashboard" replace />;
  }
  if (["IT", "Intern", "Trainee", "Non-IT"].includes(role)) {
    return <Navigate to="/clockin" replace />;
  }
  return <Navigate to="/unauthorized" replace />;
};

export default RouterElements;
