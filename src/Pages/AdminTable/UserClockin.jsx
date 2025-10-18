
// import React, { useState, useEffect } from "react";
// import Apis from "../../Networking/apis";
// import DateRangePicker from "../../Component/DateRangePicker";
// import { MdFileDownload } from "react-icons/md";
// import { saveAs } from "file-saver";
// import dayjs from "dayjs";

// const ClockInTable = () => {
//   const [clockData, setClockData] = useState([]);
//   const [userNameMap, setUserNameMap] = useState({});
//   const [searchTerm, setSearchTerm] = useState("");
//   const [debouncedSearch, setDebouncedSearch] = useState("");
//     const [showDropdown, setShowDropdown] = useState(false);
//   //const [dateRange, setDateRange] = useState([null, null]);
//   const [roles, setRoles] = useState([]);
//   const [selectedRole, setSelectedRole] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [paginationGroupStart, setPaginationGroupStart] = useState(1);
//   const [clockingFilters, setClockingFilters] = useState([]);
//   const [selectedClockingFilter, setSelectedClockingFilter] = useState({ filter_label: "All Clocking" });
//   const [showClockingDropdown, setShowClockingDropdown] = useState(false);
//   const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);


//   const itemsPerPage = 10;

//   // Debounce search input
//   useEffect(() => {
//     const timeout = setTimeout(() => {
//       setDebouncedSearch(searchTerm);
//     }, 600);
//     return () => clearTimeout(timeout);
//   }, [searchTerm]);

//   //clocking filter
//   useEffect(() => {
//     Apis.clockingFilter()
//       .then((res) => {
//         setClockingFilters(res.data);
//       })
//       .catch((err) => {
//         console.error("Error fetching clocking filters:", err.response?.data || err.message);
//       });
//   }, []);

//   // Fetch role types
//   useEffect(() => {
//     Apis.roleType()
//       .then((res) => setRoles(res.data))
//       .catch((err) =>
//         console.error("Error fetching user roles:", err.response?.data || err.message)
//       );
//   }, []);

//   // Fetch filtered clocking data
//   useEffect(() => {
//     setCurrentPage(1);
//     setLoading(true);
//     const params = {
//       search: debouncedSearch || "",
//       roleType: selectedRole || "",
//       fromDate: dateRange?.[0] ? dayjs(dateRange[0]).format("YYYY-MM-DD") : "",
//       toDate: dateRange?.[1] ? dayjs(dateRange[1]).format("YYYY-MM-DD") : "",
//       filterLabel: selectedClockingFilter?.filter_label || "All Clocking",
//     };


//     Apis.allClockingDetails(params)
//       .then((res) => {
//         setClockData(res.data);
//       })
//       .catch((err) => {
       
//       })

//       .finally(() => {
//         setLoading(false); // End loading
//       });
//   }, [debouncedSearch, selectedRole, dateRange, selectedClockingFilter]);

//   // const handleDateChange = (dates) => {
//   //   if (!dates) {
//   //     setDateRange([null, null]);
//   //   } else {
//   //     setDateRange([dates[0].toDate(), dates[1].toDate()]);
//   //   }
//   // };

//   const totalPages = Math.ceil(clockData.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const paginatedList = clockData.slice(startIndex, startIndex + itemsPerPage);

//   const handleDownload = () => {
//     if (clockData.length === 0) return alert("No data to download");

//     const headers = ["Name", "Employee ID", "Date", "Clock In", "Clock Out", "Total Hours"];
//     const rows = clockData.map(item => {
//       const name = item.name || userNameMap[item.user_ref_id] || "Unknown";
//       const clockIn = item.clock_in ? new Date(item.clock_in).toLocaleString() : "--";
//       const clockOut = item.clock_out ? new Date(item.clock_out).toLocaleString() : "--";
//       const hours = calculateHours(item.clock_in, item.clock_out);
//       return [name, item.user_ref_id, formatDate(item.clock_in), clockIn, clockOut, hours];
//     });

//     const csv = [headers, ...rows].map(row => row.join(",")).join("\n");
//     const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
//     saveAs(blob, "clock_records.csv");
//   };

//   const calculateHours = (start, end) => {
//     if (!start || !end) return "--";
//     const diffMs = new Date(end) - new Date(start);
//     if (diffMs <= 0) return "0h 0m";
//     const totalMinutes = Math.floor(diffMs / 60000);
//     const hours = Math.floor(totalMinutes / 60);
//     const minutes = totalMinutes % 60;
//     return `${hours}h ${minutes}m`;
//   };
  

//   const formatDate = (dateStr) => {
//     if (!dateStr) return "--";
//     const date = new Date(dateStr);
//     return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
//   };

//   return (
// <div className="w-full min-h-screen font-medium px-4 py-2  md:px-8">
//       <h1 className="text-3xl font-semibold text-gray-800 text-center mb-6">
//         Clock-In / Clock-Out
//       </h1>

//       {/* Filter Panel */}
//       <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-4 rounded-lg shadow-md border border-purple-100">
//         <input
//           type="search"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           placeholder="Search by name or ID..."
//           className="w-full md:w-auto flex-1 px-4 py-2 border-b-1 border-violet-300 outline-none text-sm "
//         />
//         {/* dropdown for late clockin  */}
//         <div className="relative">
//           <button
//             onClick={() => setShowClockingDropdown(!showClockingDropdown)}
//             className="bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white w-90 md:w-40 px-4 py-2 rounded-md text-sm"
//           >
//             {selectedClockingFilter?.filter_label || "All Clocking"} ▼
//           </button>

//           {showClockingDropdown && (
//             <div className="absolute mt-2 bg-white border border-gray-200 rounded shadow-lg w-44 z-20">
//               {clockingFilters.map((filter) => (
//                 <button
//                   key={filter.filter_code}
//                   onClick={() => {
//                     setSelectedClockingFilter(filter);
//                     setShowClockingDropdown(false);
//                   }}
//                   className="block w-full text-left px-4 py-2 text-sm hover:bg-purple-50"
//                 >
//                   {filter.filter_label}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Dropdown for selecting user type */}
//         <div className="relative text-center">
//           <button
//             onClick={() => setShowDropdown(!showDropdown)}
//             className="bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white w-90 md:w-40 px-4 py-2 rounded-md text-sm"
//           >
//             {selectedRole || "All Roles"} ▼
//           </button>

//           {showDropdown && (
//             <div className="absolute mt-2 bg-white border border-gray-200 rounded shadow-lg w-44 z-20">
//               <button
//                 onClick={() => {
//                   setSelectedRole(null);
//                   setShowDropdown(false);
//                 }}
//                 className="block w-full text-left px-4 py-2 text-sm hover:bg-purple-50"
//               >
//                 All Roles
//               </button>
//               {roles.map((role) => (
//                 <button
//                   key={role.role_id}
//                   onClick={() => {
//                     setSelectedRole(role.role_type);
//                     setShowDropdown(false);
//                   }}
//                   className="block w-full text-left px-4 py-2 text-sm hover:bg-purple-50"
//                 >
//                   {role.role_type}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>

//         <div className="flex gap-5 items-center">
//           <DateRangePicker
//             value={dateRange}
//             onChange={(range) => {
//               if (range && range.length === 2) {
//                 setDateRange(range);
//               }
//             }}
//           />
//           <button
//             onClick={handleDownload}
//             className="text-purple-600 text-2xl"
//             title="Download Report"
//           >
//             <MdFileDownload />
//           </button>
//         </div>
//       </div>

//       {/* Table Header */}
//       <div className="hidden lg:flex p-3 text-center font-semibold text-xs text-white uppercase bg-gradient-to-br from-gray-700 via-gray to-gray-800 tracking-widest rounded mt-4">
//         {[
//           "S.No",
//           "Name",
//           "Employee ID",
//           "Date",
//           "Clock In",
//           "Clock Out",
//           "Total Hours",
//           "Status",
//         ].map((item, i) => (
//           <div key={i} className="flex-1">
//             {item}
//           </div>
//         ))}
//       </div>

//       {/* Table Content */}
//       <div className="max-h-[25rem] overflow-auto  mt-2">
//         {loading ? (
//           <div className="text-center py-10 text-purple-600 font-semibold animate-pulse">
//             Loading updated data...
//           </div>
//         ) : paginatedList.length > 0 ? (
//           paginatedList.map((item, index) => {
//             const clockInDate = formatDate(item.clock_in);
//             // const clockInTime = item.clock_in ? new Date(item.clock_in).toLocaleTimeString() : "--";
//             const clockInDateObj = item.clock_in
//               ? new Date(item.clock_in)
//               : null;
//             const clockInTime = clockInDateObj
//               ? clockInDateObj.toLocaleTimeString()
//               : "--";

//             // Determine if clocked in late
//             let isLate = false;
//             if (clockInDateObj) {
//               const threshold = new Date(clockInDateObj);
//               threshold.setHours(10, 10, 0, 0); // 10:10 AM
//               isLate = clockInDateObj > threshold;
//             }

//             const clockOutTime = item.clock_out
//               ? new Date(item.clock_out).toLocaleTimeString()
//               : "--";
//             const totalHours = calculateHours(item.clock_in, item.clock_out);
//             const status = item.clock_out
//               ? "Clocked Out"
//               : item.clock_in
//               ? "Clocked In"
//               : "Not Clocked";
//             const name =
//               item.name || userNameMap[item.user_ref_id] || "Unknown";

//             return (
//               <div
//                 key={item.attendance_id}
//                 className="flex flex-col lg:flex-row border-b border-gray-300 bg-white text-gray-700 text-sm"
//               >
//                 <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
//                   <span className="lg:hidden font-semibold mr-18 ml-2">
//                     S.No:{" "}
//                   </span>
//                   {startIndex + index + 1}
//                 </div>
//                 <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
//                   <span className="lg:hidden font-semibold mr-16 ml-2">
//                     Name:{" "}
//                   </span>
//                   {name}
//                 </div>
//                 <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
//                   <span className="lg:hidden font-semibold mr-14 ml-2">
//                     User Id:{" "}
//                   </span>
//                   {item.user_ref_id}
//                 </div>
//                 <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
//                   <span className="lg:hidden font-semibold mr-8 ml-2">
//                     Clock Date:{" "}
//                   </span>
//                   {clockInDate}
//                 </div>
//                 <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
//                   <span className="lg:hidden font-semibold mr-12 ml-2">
//                     Clock In :{" "}
//                   </span>
//                   <span
//                     className={
//                       clockInDateObj
//                         ? isLate
//                           ? "text-red-600 font-semibold"
//                           : "text-green-600 font-semibold"
//                         : ""
//                     }
//                   >
//                     {clockInTime}
//                   </span>
//                 </div>
//                 <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
//                   <span className="lg:hidden font-semibold mr-10 ml-2">
//                     Clock Out:{" "}
//                   </span>
//                   {clockOutTime}
//                 </div>
//                 <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
//                   <span className="lg:hidden font-semibold mr-8 ml-2">
//                     Total Hours:{" "}
//                   </span>
//                   {totalHours}
//                 </div>
//                 <div className="flex-1 text-center lg:text-center py-2 text-sm ms-2 lg:ms-0 ">
//                   <span
//                     className={`px-2 py-1 rounded text-white text-xs ${
//                       status === "Clocked Out"
//                         ? "bg-green-600"
//                         : status === "Clocked In"
//                         ? "bg-yellow-500"
//                         : "bg-gray-400"
//                     }`}
//                   >
//                     {status}
//                   </span>
//                 </div>
//               </div>
//             );
//           })
//         ) : (
//           <p className="text-center text-red-500 italic mt-4">
//             No clocking data available.
//           </p>
//         )}
//       </div>

//       {/* Pagination */}
//       {!loading && totalPages > 1 && (
//         <div className="flex justify-center items-center mt-4 space-x-2 mb-15 lg:mb-0 ">
//           <button
//             onClick={() => {
//               setCurrentPage((prev) => {
//                 const newPage = Math.max(prev - 1, 1);
//                 if (newPage < paginationGroupStart) {
//                   setPaginationGroupStart(
//                     Math.max(paginationGroupStart - 3, 1)
//                   );
//                 }
//                 return newPage;
//               });
//             }}
//             disabled={currentPage === 1}
//             className="px-3 py-1 rounded border bg-white hover:bg-purple-100 disabled:opacity-50"
//           >
//             Previous
//           </button>

//           {Array.from(
//             { length: Math.min(3, totalPages - paginationGroupStart + 1) },
//             (_, idx) => {
//               const pageNumber = paginationGroupStart + idx;
//               return (
//                 <button
//                   key={pageNumber}
//                   onClick={() => setCurrentPage(pageNumber)}
//                   className={`px-3 py-1 rounded border ${
//                     currentPage === pageNumber
//                       ? "bg-purple-500 text-white"
//                       : "bg-white hover:bg-purple-100"
//                   }`}
//                 >
//                   {pageNumber}
//                 </button>
//               );
//             }
//           )}

//           <button
//             onClick={() => {
//               setCurrentPage((prev) => {
//                 const newPage = Math.min(prev + 1, totalPages);
//                 if (newPage >= paginationGroupStart + 3) {
//                   setPaginationGroupStart(paginationGroupStart + 3);
//                 }
//                 return newPage;
//               });
//             }}
//             disabled={currentPage === totalPages}
//             className="px-3 py-1 rounded border bg-white hover:bg-purple-100 disabled:opacity-50"
//           >
//             Next
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ClockInTable;

import React, { useState, useEffect } from "react";
import Apis from "../../Networking/apis";
import DateRangePicker from "../../Component/DateRangePicker";
import { MdFileDownload } from "react-icons/md";
import { saveAs } from "file-saver";
import dayjs from "dayjs";

const ClockInTable = () => {
  const [clockData, setClockData] = useState([]);
  const [userNameMap, setUserNameMap] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [paginationGroupStart, setPaginationGroupStart] = useState(1);
  const [clockingFilters, setClockingFilters] = useState([]);
  const [selectedClockingFilter, setSelectedClockingFilter] = useState({ filter_label: "All Clocking" });
  const [showClockingDropdown, setShowClockingDropdown] = useState(false);
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);

  const itemsPerPage = 10;

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 600);
    return () => clearTimeout(timeout);
  }, [searchTerm]);

  useEffect(() => {
    Apis.clockingFilter()
      .then((res) => setClockingFilters(res.data))
      .catch((err) => console.error("Clocking filters error:", err));
  }, []);

  useEffect(() => {
    Apis.roleType()
      .then((res) => setRoles(res.data))
      .catch((err) => console.error("Roles error:", err));
  }, []);

  useEffect(() => {
    setCurrentPage(1);
    setLoading(true);
    const params = {
      search: debouncedSearch || "",
      roleType: selectedRole || "",
      fromDate: dateRange?.[0] ? dayjs(dateRange[0]).format("YYYY-MM-DD") : "",
      toDate: dateRange?.[1] ? dayjs(dateRange[1]).format("YYYY-MM-DD") : "",
      filterLabel: selectedClockingFilter?.filter_label || "All Clocking",
    };

    Apis.allClockingDetails(params)
      .then((res) => setClockData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [debouncedSearch, selectedRole, dateRange, selectedClockingFilter]);

  const totalPages = Math.ceil(clockData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedList = clockData.slice(startIndex, startIndex + itemsPerPage);

  const handleDownload = () => {
    if (clockData.length === 0) return alert("No data to download");

    const headers = ["Name", "Staff ID", "Date", "Clock In", "Clock Out", "Total Hours"];
    const rows = clockData.map(item => {
      const autoClockOutTime = getAutoClockOutTime(item.clock_in, item.clock_out);
      const clockOut = item.clock_out || autoClockOutTime;
      const name = item.name || userNameMap[item.user_ref_id] || "Unknown";
      return [
        name,
        item.user_ref_id,
        formatDate(item.clock_in),
        item.clock_in ? new Date(item.clock_in).toLocaleString() : "--",
        clockOut ? new Date(clockOut).toLocaleString() : "--",
        calculateHours(item.clock_in, clockOut),
      ];
    });

    const csv = [headers, ...rows].map(row => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    saveAs(blob, "clock_records.csv");
  };

  const calculateHours = (start, end) => {
    if (!start || !end) return "--";
    const diffMs = new Date(end) - new Date(start);
    if (diffMs <= 0) return "0h 0m";
    const totalMinutes = Math.floor(diffMs / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${hours}h ${minutes}m`;
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "--";
    const date = new Date(dateStr);
    return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
  };

  const getAutoClockOutTime = (clockIn, clockOut) => {
    if (!clockIn || clockOut) return null;
    const clockInTime = new Date(clockIn);
    const now = new Date();
    const diffHours = (now - clockInTime) / (1000 * 60 * 60);
    if (diffHours >= 7) {
      const autoClockOut = new Date(clockInTime);
      autoClockOut.setHours(autoClockOut.getHours() + 7);
      return autoClockOut;
    }
    return null;
  };

  return (
    <div className="w-full min-h-screen font-medium px-4 py-2 md:px-8">
      <h1 className="text-3xl font-semibold text-gray-800 text-center mb-6">Clock-In / Clock-Out</h1>

      {/* Filter Panel */}
      <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-4 rounded-lg shadow-md border border-purple-100">
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by name or ID..."
          className="w-full md:w-auto flex-1 px-4 py-2 border-b-1 border-violet-300 outline-none text-sm"
        />

        {/* Clocking Filter Dropdown */}
        <div className="relative">
          <button onClick={() => setShowClockingDropdown(!showClockingDropdown)} className="bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white w-90 md:w-40 px-4 py-2 rounded-md text-sm">
            {selectedClockingFilter?.filter_label || "All Clocking"} ▼
          </button>
          {showClockingDropdown && (
            <div className="absolute mt-2 bg-white border border-gray-200 rounded shadow-lg w-44 z-20">
              {clockingFilters.map((filter) => (
                <button
                  key={filter.filter_code}
                  onClick={() => {
                    setSelectedClockingFilter(filter);
                    setShowClockingDropdown(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-purple-50"
                >
                  {filter.filter_label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Role Dropdown */}
        <div className="relative text-center">
          <button onClick={() => setShowDropdown(!showDropdown)} className="bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white w-90 md:w-40 px-4 py-2 rounded-md text-sm">
            {selectedRole || "All Roles"} ▼
          </button>
          {showDropdown && (
            <div className="absolute mt-2 bg-white border border-gray-200 rounded shadow-lg w-44 z-20">
              <button onClick={() => { setSelectedRole(null); setShowDropdown(false); }} className="block w-full text-left px-4 py-2 text-sm hover:bg-purple-50">All Roles</button>
              {roles.map((role) => (
                <button key={role.role_id} onClick={() => { setSelectedRole(role.role_type); setShowDropdown(false); }} className="block w-full text-left px-4 py-2 text-sm hover:bg-purple-50">
                  {role.role_type}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-5 items-center">
          <DateRangePicker value={dateRange} onChange={(range) => range && range.length === 2 && setDateRange(range)} />
          <button onClick={handleDownload} className="text-purple-600 text-2xl" title="Download Report"><MdFileDownload /></button>
        </div>
      </div>

      {/* Table Header */}
      <div className="hidden lg:flex p-3 text-center font-semibold text-xs text-white uppercase bg-gradient-to-br from-gray-700 via-gray to-gray-800 tracking-widest rounded mt-4">
        {["S.No", "Name", "staff ID", "Date", "Clock In", "Clock Out", "Total Hours", "Status"].map((item, i) => (
          <div key={i} className="flex-1">{item}</div>
        ))}
      </div>

      {/* Table Body */}
      <div className="max-h-[25rem] overflow-auto mt-2">
        {loading && (
          <div className="text-center py-10 text-purple-600 font-semibold animate-pulse">Loading updated data...</div>
        )}
        {!loading && paginatedList.length === 0 && (
          <p className="text-center text-red-500 italic mt-4">No clocking data available.</p>
        )}

        {!loading && paginatedList.length > 0 && paginatedList.map((item, index) => {
          const clockInDate = formatDate(item.clock_in);
          const clockInDateObj = item.clock_in ? new Date(item.clock_in) : null;
          const clockInTime = clockInDateObj?.toLocaleTimeString() || "--";

          const isLate = clockInDateObj ? (() => {
            const threshold = new Date(clockInDateObj);
            threshold.setHours(10, 10, 0, 0);
            return clockInDateObj > threshold;
          })() : false;

          const autoClockOutTime = getAutoClockOutTime(item.clock_in, item.clock_out);
          const finalClockOut = item.clock_out || autoClockOutTime;
          const clockOutTime = finalClockOut ? finalClockOut.toLocaleTimeString() : "--";
          const totalHours = calculateHours(item.clock_in, finalClockOut);
          const isAutoClockOut = !!autoClockOutTime;

          const name = item.name || userNameMap[item.user_ref_id] || "Unknown";
          const status = item.clock_out
            ? "Clocked Out"
            : item.clock_in
              ? (isAutoClockOut ? "Auto Clocked Out" : "Clocked In")
              : "Not Clocked";

          return (
            <div key={item.attendance_id} className="flex flex-col lg:flex-row border-b border-gray-300 bg-white text-gray-700 text-sm">
              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">{startIndex + index + 1}</div>
              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">{name}</div>
              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">{item.user_ref_id}</div>
              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">{clockInDate}</div>
              
              {/* Clock In with red/green */}
              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
                <span className={clockInDateObj ? isLate ? "text-red-600 font-semibold" : "text-green-600 font-semibold" : ""}>
                  {clockInTime}
                </span>
              </div>

              {/* Clock Out, red if auto */}
              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
                <span className={isAutoClockOut ? "text-red-600 font-semibold" : ""}>
                  {clockOutTime}
                </span>
              </div>

              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">{totalHours}</div>
              <div className="flex-1 text-center lg:text-center py-2 text-sm ms-2 lg:ms-0">
                <span className={`px-2 py-1 rounded text-white text-xs ${
                  status === "Clocked Out"
                    ? "bg-green-600"
                    : status === "Auto Clocked Out"
                      ? "bg-red-600"
                      : status === "Clocked In"
                        ? "bg-yellow-500"
                        : "bg-gray-400"
                }`}>
                  {status}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className="flex justify-center items-center mt-4 space-x-2 mb-15 lg:mb-0">
          <button onClick={() => {
            setCurrentPage((prev) => {
              const newPage = Math.max(prev - 1, 1);
              if (newPage < paginationGroupStart) {
                setPaginationGroupStart(Math.max(paginationGroupStart - 3, 1));
              }
              return newPage;
            });
          }} disabled={currentPage === 1} className="px-3 py-1 rounded border bg-white hover:bg-purple-100 disabled:opacity-50">
            Previous
          </button>

          {Array.from({ length: Math.min(3, totalPages - paginationGroupStart + 1) }, (_, idx) => {
            const pageNum = paginationGroupStart + idx;
            return (
              <button key={pageNum} onClick={() => setCurrentPage(pageNum)} className={`px-3 py-1 rounded border ${currentPage === pageNum ? "bg-purple-500 text-white" : "bg-white hover:bg-purple-100"}`}>
                {pageNum}
              </button>
            );
          })}

          <button onClick={() => {
            setCurrentPage((prev) => {
              const newPage = Math.min(prev + 1, totalPages);
              if (newPage >= paginationGroupStart + 3) {
                setPaginationGroupStart(paginationGroupStart + 3);
              }
              return newPage;
            });
          }} disabled={currentPage === totalPages} className="px-3 py-1 rounded border bg-white hover:bg-purple-100 disabled:opacity-50">
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ClockInTable;
