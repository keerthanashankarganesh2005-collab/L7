
import React, { useState, useEffect } from 'react';
import Apis from '../../Networking/apis';
import DateRangePicker from '../../Component/DateRangePicker';
import { MdFileDownload } from 'react-icons/md';
import { FaEye } from "react-icons/fa";
import { saveAs } from 'file-saver';
import dayjs from "dayjs";
import { toast, ToastContainer } from 'react-toastify';


const LeaveManagement = () => {
  const [leaveData, setLeaveData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState('');
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [paginationGroupStart, setPaginationGroupStart] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [leaveModes, setLeaveModes] = useState([]);

  const itemsPerPage = 10;


  const openModal = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  }
  const closeModal = () => {
    setSelectedUser(false);
    setIsModalOpen(null);
  }
  // leave approval
  //   useEffect(() => {
  //   Apis.leaveMode()
  //     .then((res) => setLeaveModes(res.data))
  //     .catch((err) => console.error("Failed to fetch leave modes:", err));
  // }, []);

  // const handleLeaveModeChange = (userRefId, leaveApproveId) => {
  //   // Optimistic UI update
  //   setLeaveData((prev) =>
  //     prev.map((item) =>
  //       item.user_ref_id === userRefId ? { ...item, leave_mode_id: leaveApproveId } : item
  //     )
  //   );

  //   Apis.updateLeaveMode({ user_ref_id: userRefId, leave_mode_id: leaveApproveId })
  //     .then(() => {
  // fetchLeaveDate();
  //     })
  //     .catch((err) => {
  //       console.error("Failed to update leave mode:", err);
  //       fetchLeaveDate();// Optional rollback logic
  //     });
  // };

  // Debounce search
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 600);
    return () => clearTimeout(timeout);
  }, [searchTerm]);

  // Fetch roles
  useEffect(() => {
    Apis.roleType()
      .then((res) => setRoles(res.data))
      .catch((err) =>
        console.error("Error fetching user roles:", err.response?.data || err.message)
      );
  }, []);

  // Fetch leave data based on filters
  useEffect(() => {
    setLoading(true);
    fetchLeaveDate();


  }, [debouncedSearch, selectedRole, dateRange]);
  const params = {
    search: debouncedSearch || '',
    roleType: selectedRole || '',
    fromDate: dateRange?.[0] ? dayjs(dateRange[0]).format("YYYY-MM-DD") : '',
    toDate: dateRange?.[1] ? dayjs(dateRange[1]).format("YYYY-MM-DD") : '',
  };
  const fetchLeaveDate = () => {
    Apis.admin_leave_request_all(params)
      .then((res) => setLeaveData(res.data))
      .catch((err) =>
        console.error("Error fetching leave data:", err.response?.data || err.message)
      )
      .finally(() => setLoading(false));
  }
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
  };

  const handleDownload = () => {
    if (leaveData.length === 0) return toast("No data to download");

    const headers = ["Name", "Staff ID", "Role", "Leave Type", "Day Type", "From", "To", "Reason"];
    const rows = leaveData.map(item => [
      item.name || "Unknown",
      item.user_ref_id,
      item.role_type,
      item.leave_type,
      item.day_type,
      formatDate(item.leave_from_date),
      formatDate(item.leave_to_date),
      item.leave_reason
    ]);

    const csv = [headers, ...rows].map(row => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    saveAs(blob, "leave_records.csv");
  };

  const totalPages = Math.ceil(leaveData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = leaveData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="w-full min-h-screen font-medium px-4 py-6 md:px-8">
      <ToastContainer/>
      <h1 className="text-3xl font-semibold text-gray-800 text-center mb-6">
        Leave Management
      </h1>

      {/* Filters */}
      <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-4 rounded-lg shadow-md border border-purple-100">
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by name or ID..."
          className="w-full md:w-auto flex-1 px-4 py-2 border-b-1 border-violet-300 outline-none text-sm "
        />
        {/* className="w-full md:w-auto flex-1 px-4 py-2 border border-violet-300 rounded-md text-sm shadow-sm focus:ring-2 focus:ring-violet-500" */}

        <div className="relative text-center">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white w-90 md:w-40 px-4 py-2 rounded-md text-sm"
          >
            {selectedRole || "User Types"} ▼
          </button>

          {showDropdown && (
            <div className="absolute mt-2 bg-white border border-gray-200 rounded shadow-lg w-44 z-20">
              <button
                onClick={() => {
                  setSelectedRole("");
                  setShowDropdown(false);
                }}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-purple-50"
              >
                All Roles
              </button>
              {roles.map((role) => (
                <button
                  key={role.role_id}
                  onClick={() => {
                    setSelectedRole(role.role_type);
                    setShowDropdown(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-purple-50"
                >
                  {role.role_type}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-5 items-center">
          <DateRangePicker
            value={dateRange}
            onChange={(range) => {
              if (range && range.length === 2) {
                setDateRange(range);
              }
            }}
          />
          <button
            onClick={handleDownload}
            className="text-purple-700 text-2xl"
            title="Download Report"
          >
            <MdFileDownload />
          </button>
        </div>
      </div>

      {/* Table Header */}
      <div className="hidden lg:flex p-3.5 text-center font-semibold text-xs text-white uppercase bg-gradient-to-br from-gray-700 via-gray to-gray-800 tracking-widest mt-6 rounded">
        {["S.No", "Name",  "Role", "Leave Type",  "From", "To","Action" ].map((title, i) => (
          <div key={i} className="flex-1">
            {title}
          </div>
        ))}
      </div>

      {/* Table Body */}
      <div className="max-h-[26rem] overflow-auto no-scrollbar mt-2">
        {loading ? (
          <div className="text-center py-10 text-purple-600 font-semibold animate-pulse">
            Loading leave records...
          </div>
        ) : paginatedData.length > 0 ? (
          paginatedData.map((item, index) => (
            <div
              key={item.id || `${item.user_ref_id}-${index}`}
              className="flex flex-col lg:flex-row border-b border-gray-300 bg-white text-gray-700 text-sm"
            >
              <div className="flex-1 text-start lg:text-center py-2 ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-14 ml-2">S.No:</span>
                {startIndex + index + 1}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-12 ml-2">Name:</span>
                {item.name || "Unknown"}
              </div>
              {/* <div className="flex-1 text-start lg:text-center py-2 px-2">
                <span className="lg:hidden font-semibold block mb-1">Employee ID:</span>
                {item.user_ref_id}
              </div> */}
              <div className="flex-1 text-start lg:text-center py-2 ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-14 ml-2">Role:</span>
                {item.role_type}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-3 ml-2">Leave Type:</span>
                {item.leave_type}
              </div>
              {/* <div className="flex-1 text-start lg:text-center py-2 px-2">
                <span className="lg:hidden font-semibold mr-12 ml-2">Day Type:</span>
                {item.day_type}
              </div> */}
              <div className="flex-1 text-start lg:text-center py-2 ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-12 ml-2">From:</span>
                {formatDate(item.leave_from_date)}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-16 ml-2">To:</span>
                {formatDate(item.leave_to_date)}
              </div>
              {/* <div className="flex-1 text-start lg:text-center py-2 px-2">
                <span className="lg:hidden font-semibold block mb-1">Reason:</span>
                {item.leave_reason}
              </div> */}

              {/* === New Action Column === */}
              <div className="flex-1 text-center py-2 text-sm space-x-2">
                <button
                  onClick={() => openModal(item)}
                  className="text-purple-600 hover:text-purple-800"
                  aria-label="View Details"
                >
                  <FaEye />
                </button>

                <select
            value={item.leave_mode_id}
            onChange={(e) => handleLeaveModeChange(item.user_ref_id, e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            {leaveModes.map((mode) => (
              <option key={mode.id} value={mode.id}>
                {mode.leave_mode}
              </option>
            ))}
          </select>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-red-500 italic mt-4">
            No leave data available.
          </p>
        )}
      </div>

      {/* modal  */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-2xl w-full relative mx-4">
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-gray-600 hover:text-red-500"
            >
              ✖
            </button>

            {selectedUser ? (
              <>
                <h2 className="text-2xl font-bold mb-4 text-purple-700">
                  User Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-800">
                  <div>
                    <strong>Name:</strong> {selectedUser.name}
                  </div>
                  <div>
                    <strong>User ID:</strong> {selectedUser.user_ref_id}
                  </div>
                  <div>
                    <strong>Role Type:</strong> {selectedUser.role_type}
                  </div>
                  <div>
                    <strong>Leave Type:</strong> {selectedUser.leave_type}
                  </div>
                  <div>
                    <strong>Day Type:</strong> {selectedUser.day_type}
                  </div>
                  <div>
                  <strong>From Date :</strong> {formatDate(selectedUser.leave_from_date)}
                  </div>
                  <div>
                    <strong>To Date:</strong> {formatDate(selectedUser.leave_to_date)}
                  </div>
                  <div>
                    <strong>Reason:</strong> {selectedUser.leave_reason}
                  </div>
                  {/* <div>
                    <strong>Mode:</strong>{" "}
                    {workModes.find(
                      (mode) => mode.id === selectedUser.work_mode_id
                    )?.work_mode || "N/A"}
                  </div> */}
                </div>
              </>
            ) : (
              <p className="text-center text-gray-500">No User selected.</p>
            )}
          </div>
        </div>
      )}
      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className="flex justify-center mt-4 gap-2 items-center text-sm">
          <button
            onClick={() => {
              setCurrentPage((prev) => {
                const newPage = Math.max(prev - 1, 1);
                if (newPage < paginationGroupStart)
                  setPaginationGroupStart(
                    Math.max(paginationGroupStart - 3, 1)
                  );
                return newPage;
              });
            }}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded border bg-white hover:bg-purple-100 disabled:opacity-50"
          >
            Previous
          </button>

          {Array.from(
            { length: Math.min(3, totalPages - paginationGroupStart + 1) },
            (_, idx) => {
              const pageNumber = paginationGroupStart + idx;
              return (
                <button
                  key={pageNumber}
                  onClick={() => setCurrentPage(pageNumber)}
                  className={`px-3 py-1 rounded border ${currentPage === pageNumber
                      ? "bg-purple-500 text-white"
                      : "bg-white hover:bg-purple-100"
                    }`}
                >
                  {pageNumber}
                </button>
              );
            }
          )}

          <button
            onClick={() => {
              setCurrentPage((prev) => {
                const newPage = Math.min(prev + 1, totalPages);
                if (newPage >= paginationGroupStart + 3)
                  setPaginationGroupStart(paginationGroupStart + 3);
                return newPage;
              });
            }}
            disabled={currentPage === totalPages}
            className="px-3 py-1 rounded border bg-white hover:bg-purple-100 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default LeaveManagement;
