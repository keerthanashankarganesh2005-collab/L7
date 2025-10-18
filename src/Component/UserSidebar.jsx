import React, { useState, useEffect, useRef, useContext } from "react";
import {
   FiLogOut, FiMenu,  FiClock, FiCalendar, FiChevronDown, FiChevronUp
} from "react-icons/fi";
import { MdOutlinePostAdd } from "react-icons/md";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { deleteCookie } from "../Utils/Cookies";
import { SidebarContext } from "../App";
import icon from "../assets/icon.png";

const UserSidebar = () => {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState({});
  const sidebarRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { setIsSidebarOpen } = useContext(SidebarContext);

  const handleResize = () => {
    const mobile = window.innerWidth < 768;
    setIsMobile(mobile);
    if (mobile) {
      setOpen(false);
      setIsSidebarOpen(false);
    } else {
      setOpen(true);
      setIsSidebarOpen(true);
    }
  };

  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    setIsSidebarOpen(open);
  }, [open, setIsSidebarOpen]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isMobile &&
        open &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target) &&
        !event.target.closest(".menu-button")
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobile, open]);

  const menuItems = [
    
    { label: "ClockIn", icon: <FiClock />, path: "/clockin" },
    { label: "Leave Form", icon: <FiCalendar />, path: "/leaveform" },
    { label: "Add Task", icon: <MdOutlinePostAdd />, path: "/userAddTask" }

  ];

  const toggleDropdown = (label) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [label]: !prev[label]
    }));
  };

  const handleLogout = () => {
    deleteCookie("accessToken");
    localStorage.removeItem("accessToken");
    navigate("/");
  };

  const MobileNav = () => (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-gradient-to-br from-gray-700 via-gray to-gray-800 text-white shadow-lg z-[60] border-t border-white/20">
      <div className="flex justify-around items-center h-16">
        {menuItems.slice(0, 4).map(({ label, icon, path }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={label}
              onClick={() => navigate(path)}
              className={`flex flex-col items-center justify-center w-full h-full ${
                isActive ? "text-white" : "text-white/80"
              }`}
            >
              {React.cloneElement(icon, {
                size: 20,
                className: isActive ? "text-white" : "text-white/80",
              })}
              <span className="text-xs mt-1">{label}</span>
            </button>
          );
        })}
        <button
          onClick={handleLogout}
          className="flex flex-col items-center justify-center w-full h-full text-white/80"
        >
          <FiLogOut size={20} />
          <span className="text-xs mt-1">Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <button
        onClick={() => {
          setOpen(!open);
          setIsSidebarOpen(!open);
        }}
        className="menu-button fixed top-4 left-4 z-[70] hidden md:block bg-purple-600 text-white p-2 rounded-md shadow-lg hover:bg-blue-700 transition-colors"
        aria-label="Toggle menu"
      >
        <FiMenu size={24} />
      </button>

      <AnimatePresence>
        {isMobile && open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black z-[65]"
            onClick={() => {
              setOpen(false);
              setIsSidebarOpen(false);
            }}
          />
        )}
      </AnimatePresence>

      <motion.nav
        ref={sidebarRef}
        layout
        initial={false}
        animate={{
          width: open
            ? isMobile
              ? "80%"
              : "14rem"
            : isMobile
            ? "0"
            : "3.5rem",
          x: isMobile ? (open ? 0 : "-100%") : 0,
          opacity: isMobile ? (open ? 1 : 0) : 1,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`fixed top-0 left-0  h-screen  bg-gradient-to-br from-gray-900 via-gray-700 to-gray-900 text-white shadow-lg z-[70] overflow-hidden ${
          isMobile ? (open ? "block" : "hidden") : "block"
        }`}
      >
        <div className="hidden md:flex justify-end px-5 pt-3">
          <button
            onClick={() => {
              setOpen(!open);
              setIsSidebarOpen(!open);
            }}
            className="text-white hover:bg-white/10 p-1 rounded-md transition-colors"
            aria-label="Toggle sidebar"
          >
            <FiMenu size={22} />
          </button>
        </div>

        <div
          className={`flex items-center gap-2 px-4 py-4 border-b border-white/20 ${
            !open && "justify-center"
          }`}
        >
          {/* <div
            className={`${
              open ? "w-10 h-10" : "w-6 h-6"
            } bg-white rounded-full transition-all duration-300`}
          >
            <img
              src={icon}
              alt="Logo"
              className="w-full h-full object-cover rounded-full"
            />
          </div> */}
          {open && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <span className="block text-base font-semibold">Attendance Software</span>
              <span className="block text-xs text-white/80">User</span>
            </motion.div>
          )}
        </div>

        <div className="mt-4 space-y-1 px-2 overflow-y-auto h-[calc(100vh-180px)] scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
          {menuItems.map(({ label, icon, path, children }) => {
            const isActive = location.pathname === path;
            const isExpanded = expandedMenus[label];

            return (
              <div key={label}>
                <motion.div
                  layout
                  className={`relative flex h-12 w-full items-center rounded-md transition-all px-2 cursor-pointer ${
                    isActive
                      ? "bg-white/20 text-white font-semibold border-l-4 border-white"
                      : "text-white/80 hover:bg-white/10"
                  }`}
                >
                  <div
                    className="grid h-full w-10 place-content-center text-lg"
                    onClick={() => {
                      if (children) {
                        navigate(path);
                        if (isMobile) setOpen(false);
                      } else {
                        navigate(path);
                      }
                    }}
                  >
                    {React.cloneElement(icon, {
                      color: isActive ? "#ffffff" : "#e0e0e0",
                      size: open ? 20 : 22,
                    })}
                  </div>

                  {open && (
                    <>
                      <span
                        onClick={() => {
                          navigate(path);
                          if (isMobile) setOpen(false);
                        }}
                        className="text-sm font-medium flex-1 text-left"
                      >
                        {label}
                      </span>
                      {children && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleDropdown(label);
                          }}
                          className="ml-auto"
                        >
                          {isExpanded ? (
                            <FiChevronUp size={16} />
                          ) : (
                            <FiChevronDown size={16} />
                          )}
                        </button>
                      )}
                    </>
                  )}
                </motion.div>

                {children && open && isExpanded && (
                  <div className="pl-10 space-y-1 mt-1">
                    {children.map((child) => {
                      const childActive = location.pathname === child.path;
                      return (
                        <button
                          key={child.label}
                          onClick={() => {
                            navigate(child.path);
                            if (isMobile) setOpen(false);
                          }}
                          className={`flex items-center text-sm w-full text-left transition-all px-2 py-1 rounded-md ${
                            childActive
                              ? "bg-white/20 text-white"
                              : "text-white/70 hover:bg-white/10"
                          }`}
                        >
                          <span className="mr-2">{child.icon}</span>
                          {child.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <motion.button
          layout
          onClick={handleLogout}
          className="absolute bottom-0 left-0 right-0 border-t border-white/20 hover:bg-white/20 transition-all h-14 hidden md:block"
        >
          <div className="flex items-center p-2 h-full">
            <div className="grid h-10 w-10 place-content-center text-lg">
              <FiLogOut size={open ? 20 : 22} />
            </div>
            {open && (
              <motion.span
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="text-sm font-medium"
              >
                Logout
              </motion.span>
            )}
          </div>
        </motion.button>
      </motion.nav>

      {isMobile && <MobileNav />}
    </>
  );
};

export default UserSidebar;


// import React, { useState, useEffect, useRef } from "react";
// import {
//   FiLogOut, FiMenu, FiClock, FiCalendar, FiChevronDown, FiChevronUp
// } from "react-icons/fi";
// import { motion, AnimatePresence } from "framer-motion";
// import { useNavigate, useLocation } from "react-router-dom";
// import { deleteCookie } from "../Utils/Cookies";
// import icon from "../assets/icon.png";

// const UserSidebar = () => {
//   const [open, setOpen] = useState(false);
//   const [isMobile, setIsMobile] = useState(false);
//   const [expandedMenus, setExpandedMenus] = useState({});
//   const sidebarRef = useRef(null);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const handleResize = () => {
//     const mobile = window.innerWidth < 768;
//     setIsMobile(mobile);
//     setOpen(!mobile);
//   };

//   useEffect(() => {
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (
//         isMobile &&
//         open &&
//         sidebarRef.current &&
//         !sidebarRef.current.contains(event.target) &&
//         !event.target.closest(".menu-button")
//       ) {
//         setOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, [isMobile, open]);

//   const menuItems = [
//     { label: "ClockIn", icon: <FiClock />, path: "/clockin" },
//     { label: "Leave Form", icon: <FiCalendar />, path: "/leaveform" },
//     { label: "Add Task", icon: <FiCalendar />, path: "/userAddTask" }
//   ];

//   const toggleDropdown = (label) => {
//     setExpandedMenus((prev) => ({
//       ...prev,
//       [label]: !prev[label]
//     }));
//   };

//   const handleLogout = () => {
//     deleteCookie("accessToken");
//     localStorage.removeItem("accessToken");
//     navigate("/");
//   };

//   const MobileNav = () => (
//     <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-gradient-to-br from-gray-700 via-gray to-gray-800 text-white shadow-lg z-[60] border-t border-white/20">
//       <div className="flex justify-around items-center h-16">
//         {menuItems.slice(0, 4).map(({ label, icon, path }) => {
//           const isActive = location.pathname === path;
//           return (
//             <button
//               key={label}
//               onClick={() => navigate(path)}
//               className={`flex flex-col items-center justify-center w-full h-full ${
//                 isActive ? "text-white" : "text-white/80"
//               }`}
//             >
//               {React.cloneElement(icon, {
//                 size: 20,
//                 className: isActive ? "text-white" : "text-white/80",
//               })}
//               <span className="text-xs mt-1">{label}</span>
//             </button>
//           );
//         })}
//         <button
//           onClick={handleLogout}
//           className="flex flex-col items-center justify-center w-full h-full text-white/80"
//         >
//           <FiLogOut size={20} />
//           <span className="text-xs mt-1">Logout</span>
//         </button>
//       </div>
//     </div>
//   );

//   return (
//     <>
//       <button
//         onClick={() => setOpen(!open)}
//         className="menu-button fixed top-4 left-4 z-[70] hidden md:block bg-purple-600 text-white p-2 rounded-md shadow-lg hover:bg-blue-700 transition-colors"
//         aria-label="Toggle menu"
//       >
//         <FiMenu size={24} />
//       </button>

//       <AnimatePresence>
//         {isMobile && open && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 0.5 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.2 }}
//             className="fixed inset-0 bg-black z-[65]"
//             onClick={() => setOpen(false)}
//           />
//         )}
//       </AnimatePresence>

//       <motion.nav
//         ref={sidebarRef}
//         layout
//         initial={false}
//         animate={{
//           width: open
//             ? isMobile
//               ? "80%"
//               : "14rem"
//             : isMobile
//             ? "0"
//             : "3.5rem",
//           x: isMobile ? (open ? 0 : "-100%") : 0,
//           opacity: isMobile ? (open ? 1 : 0) : 1,
//         }}
//         transition={{ duration: 0.3, ease: "easeInOut" }}
//         className={`fixed top-0 left-0 h-screen bg-gradient-to-br from-gray-700 via-gray to-gray-800 text-white shadow-lg z-[70] overflow-hidden ${
//           isMobile ? (open ? "block" : "hidden") : "block"
//         }`}
//       >
//         <div className="hidden md:flex justify-end px-5 pt-3">
//           <button
//             onClick={() => setOpen(!open)}
//             className="text-white hover:bg-white/10 p-1 rounded-md transition-colors"
//             aria-label="Toggle sidebar"
//           >
//             <FiMenu size={22} />
//           </button>
//         </div>

//         <div
//           className={`flex items-center gap-2 px-4 py-4 border-b border-white/20 ${
//             !open && "justify-center"
//           }`}
//         >
//           <div
//             className={`${
//               open ? "w-10 h-10" : "w-6 h-6"
//             } bg-white rounded-full transition-all duration-300`}
//           >
//             <img
//               src={icon}
//               alt="Logo"
//               className="w-full h-full object-cover rounded-full"
//             />
//           </div>
//           {open && (
//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: -20 }}
//               transition={{ duration: 0.2 }}
//             >
//               <span className="block text-base font-semibold">Attendance Software</span>
//               <span className="block text-xs text-white/80">User</span>
//             </motion.div>
//           )}
//         </div>

//         <div className="mt-4 space-y-1 px-2 overflow-y-auto h-[calc(100vh-180px)] scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
//           {menuItems.map(({ label, icon, path, children }) => {
//             const isActive = location.pathname === path;
//             const isExpanded = expandedMenus[label];

//             return (
//               <div key={label}>
//                 <motion.div
//                   layout
//                   className={`relative flex h-12 w-full items-center rounded-md transition-all px-2 cursor-pointer ${
//                     isActive
//                       ? "bg-white/20 text-white font-semibold border-l-4 border-white"
//                       : "text-white/80 hover:bg-white/10"
//                   }`}
//                 >
//                   <div
//                     className="grid h-full w-10 place-content-center text-lg"
//                     onClick={() => {
//                       navigate(path);
//                       if (isMobile) setOpen(false);
//                     }}
//                   >
//                     {React.cloneElement(icon, {
//                       color: isActive ? "#ffffff" : "#e0e0e0",
//                       size: open ? 20 : 22,
//                     })}
//                   </div>

//                   {open && (
//                     <>
//                       <span
//                         onClick={() => {
//                           navigate(path);
//                           if (isMobile) setOpen(false);
//                         }}
//                         className="text-sm font-medium flex-1 text-left"
//                       >
//                         {label}
//                       </span>
//                       {children && (
//                         <button
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             toggleDropdown(label);
//                           }}
//                           className="ml-auto"
//                         >
//                           {isExpanded ? (
//                             <FiChevronUp size={16} />
//                           ) : (
//                             <FiChevronDown size={16} />
//                           )}
//                         </button>
//                       )}
//                     </>
//                   )}
//                 </motion.div>

//                 {children && open && isExpanded && (
//                   <div className="pl-10 space-y-1 mt-1">
//                     {children.map((child) => {
//                       const childActive = location.pathname === child.path;
//                       return (
//                         <button
//                           key={child.label}
//                           onClick={() => {
//                             navigate(child.path);
//                             if (isMobile) setOpen(false);
//                           }}
//                           className={`flex items-center text-sm w-full text-left transition-all px-2 py-1 rounded-md ${
//                             childActive
//                               ? "bg-white/20 text-white"
//                               : "text-white/70 hover:bg-white/10"
//                           }`}
//                         >
//                           <span className="mr-2">{child.icon}</span>
//                           {child.label}
//                         </button>
//                       );
//                     })}
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>

//         <motion.button
//           layout
//           onClick={handleLogout}
//           className="absolute bottom-0 left-0 right-0 border-t border-white/20 hover:bg-white/20 transition-all h-14 hidden md:block"
//         >
//           <div className="flex items-center p-2 h-full">
//             <div className="grid h-10 w-10 place-content-center text-lg">
//               <FiLogOut size={open ? 20 : 22} />
//             </div>
//             {open && (
//               <motion.span
//                 layout
//                 initial={{ opacity: 0, x: -10 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -10 }}
//                 transition={{ duration: 0.2 }}
//                 className="text-sm font-medium"
//               >
//                 Logout
//               </motion.span>
//             )}
//           </div>
//         </motion.button>
//       </motion.nav>

//       {isMobile && <MobileNav />}
//     </>
//   );
// };

// export default UserSidebar;
