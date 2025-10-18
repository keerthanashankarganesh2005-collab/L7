


import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaEdit, FaEye } from "react-icons/fa";
import { MdFileDownload } from "react-icons/md";
import { saveAs } from "file-saver";
import Apis from "../../Networking/apis";
import DeleteUser from "../CurdForEmployee/DeleteButton";
import Modal from "react-modal";
import { toast, ToastContainer } from 'react-toastify';

const EmployeeData = () => {
  const location = useLocation();

  const [employeeList, setEmployeeList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [workModes, setWorkModes] = useState([]);
  const [selectedWorkMode, setSelectedWorkMode] = useState(null);

  const itemsPerPage = 9;

  const openModal = (employee) => {
    setSelectedEmployee(employee);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedEmployee(null);
  };

  // Fetch work modes once on mount
  useEffect(() => {
    Apis.workMode()
      .then((res) => {
        setWorkModes(res.data);
      })
      .catch((err) => {
        // console.error("Failed to fetch work modes:", err);
        toast(err.response.data.error)
      });
  }, []);
  const handleModeChange = (userId, newMode) => {
    // Optimistic update on UI
    setEmployeeList((prev) =>
      prev.map((emp) =>
        emp.id === userId ? { ...emp, mode_of_work: newMode } : emp
      )
    );

    console.log("user_id", userId)
    // Call backend to update only this user
    Apis.updateWorkMode({ user_ref_id: userId, work_mode_id: newMode })
      .then(() => {
        // Refetch just this user or entire list
        fetchEmployees();
      })
      .catch((err) => {
        console.error("Update failed:", err);
        // Optionally rollback UI change:
        // fetchEmployees();
      });
  };


  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 1000);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  // Fetch employees when debouncedSearchTerm or selectedWorkMode changes
  useEffect(() => {
    fetchEmployees();
    setCurrentPage(1); // Reset page on filters change
  }, [debouncedSearchTerm, selectedWorkMode]);

  const fetchEmployees = () => {
    setLoading(true);

    // Prepare params for API call
    const params = {};
    if (debouncedSearchTerm) params.search = debouncedSearchTerm;
    if (selectedWorkMode) params.work_mode = selectedWorkMode;

    Apis.employee(params)
      .then((res) => {
        setEmployeeList(res.data);
      })
      .catch((err) => {
        console.error("Error fetching staffs:", err.response?.data || err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };


  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Pagination calculations
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentEmployees = employeeList.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(employeeList.length / itemsPerPage);

  const handleDeleteSuccess = (id) => {
    setEmployeeList((prev) => prev.filter((item) => item.emp_Id !== id));
  };

  const handleDownload = () => {
    if (employeeList.length === 0) {
     toast("No data to download");
      return;
    }

    const csvRows = [
      ["Name", "Mobile", "Email", "Role"],
      ...employeeList.map((emp) => [
        emp.emp_name,
        emp.emp_MobileNo,
        emp.emp_email,
        emp.emp_role,
      ]),
    ];

    const csvContent = csvRows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8" });
    saveAs(blob, "filtered_staffs.csv");
  };

  return (
    <div className="w-full min-h-screen px-4 md:px-6 py-6">
      <ToastContainer/>
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Staff Data
      </h1>

      {/* Controls */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-4 rounded-lg shadow-md border border-blue-100 mb-2">
        {/* Search Input */}
        <input
          type="search"
          value={searchTerm}
          onChange={handleSearch}
          className="w-full md:w-max-full px-4 py-2 border-b-1 border-violet-300 outline-none text-sm"
          placeholder="Search staff..."
        />
        {/* Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white w-90 md:w-40 px-4 py-2 rounded-md text-sm"
          >
            User Types ▼
          </button>
          {showDropdown && (
            <div className="absolute mt-2 bg-white border border-gray-200 rounded shadow-lg w-44 z-20">
              <Link
                to="/staffData"
                className="block px-4 py-2 text-sm hover:bg-blue-50"
              >
                IT
              </Link>
              <Link
                to="/interns"
                className="block px-4 py-2 text-sm hover:bg-blue-50"
              >
                Interns
              </Link>
              <Link
                to="/trainees"
                className="block px-4 py-2 text-sm hover:bg-blue-50"
              >
                Trainees
              </Link>
              <Link
                to="/nonIT"
                className="block px-4 py-2 text-sm hover:bg-blue-50"
              >
                Non IT
              </Link>

            </div>
          )}
        </div>

        {/* Download Button */}
        <button
          onClick={handleDownload}
          className="text-purple-700 hover:text-purple-900 text-2xl"
          title="Download Report"
        >
          <MdFileDownload className="items-center ml-40 md:ml-0" />
        </button>
      </div>

      {/* Table Header */}
      <div className="hidden lg:flex py-3.5 text-center font-semibold text-xs text-white uppercase bg-gradient-to-br from-gray-700 via-gray to-gray-800 tracking-widest">
        {["S.No", "Name", "Mobile", "Position", "Basic", "Mode", "Action"].map(
          (item, i) => (
            <div key={i} className="flex-1">
              {item}
            </div>
          )
        )}
      </div>

      {/* Table Body */}
      <div className="max-h-[26rem] overflow-auto no-scrollbar mt-2">
        {loading ? (
          <div className="text-center py-10 text-purple-600 font-semibold animate-pulse">
            Loading updated data...
          </div>
        ) : currentEmployees.length > 0 ? (
          currentEmployees.map((item, i) => (
            <div
              key={i}
              className="flex flex-col lg:flex-row border-b border-gray-300 bg-white text-gray-600 text-sm"
            >
              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 w-full lg:ms-0">
                <span className="lg:hidden font-semibold mr-14 ml-2">S.No: </span>
                {indexOfFirstItem + i + 1}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-12 ml-2">Name: </span>
                {item.emp_name}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-10 ml-2">Mobile: </span>
                {item.emp_MobileNo}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold ml-2 mr-8">Position: </span>
                {item.emp_role}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold ml-2 mr-8">Basics: </span>
                {item.emp_base_pay}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-10 ml-2">Mode : </span>
                <select
                  value={item.work_mode_id}
                  onChange={(e) => handleModeChange(item.emp_Id, e.target.value)}
                  className="border border-gray-300 rounded px-2 py-1 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {workModes.map((mode) => (
                    <option key={mode.id} value={mode.id}>
                      {mode.work_mode}
                    </option>
                  ))}
                </select>

              </div>

              <div className="flex-1 text-center py-2 text-sm space-x-2">
                <div className="inline-flex items-center space-x-2 justify-center mt-2 md:mt-0 mb-10 md:mb-0">
                  <button
                    onClick={() => openModal(item)}
                    className="text-purple-600 hover:text-purple-800"
                  >
                    <FaEye />
                  </button>
                  <Link
                    to={`/edit/${item.emp_Id}`}
                    className=" px-1 py-1 rounded"
                    state={{ from: location.pathname }}
                  >
                    <FaEdit className="text-yellow-500" />
                  </Link>
                  <DeleteUser
                    id={item.emp_Id}
                    roleType="IT"
                    onDeleteSuccess={handleDeleteSuccess}
                  />
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-red-600 italic mt-4">
            No staff data available.
          </p>
        )}
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        contentLabel="Staff Details"
        ariaHideApp={false}
        className="bg-white p-6 rounded-md shadow-lg max-w-xl mx-auto mt-20 relative"
        overlayClassName="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50"
      >
        <button
          onClick={closeModal}
          className="absolute top-2 right-2 text-gray-600 hover:text-red-500"
        >
          ✖
        </button>

        {selectedEmployee ? (
          <>
            <h2 className="text-xl font-bold mb-4 text-purple-700">
              Staff Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-800">
              <div>
                <strong>Name:</strong> {selectedEmployee.emp_name}
              </div>
              <div>
                <strong>Mobile:</strong> {selectedEmployee.emp_MobileNo}
              </div>
              <div>
                <strong>Staff ID:</strong> {selectedEmployee.emp_Id}
              </div>
              <div>
                <strong>Email:</strong> {selectedEmployee.emp_email}
              </div>
              <div>
                <strong>Position:</strong> {selectedEmployee.emp_role}
              </div>
              <div>
                <strong>Department:</strong> {selectedEmployee.department_id}
              </div>
              <div>
                <strong>Blood Group:</strong> {selectedEmployee.emp_bloodgroup}
              </div>
              <div>
                <strong>Date of birth:</strong> {selectedEmployee.date_of_birth}
              </div>
              <div>
                <strong>Date of Appiontment:</strong> {selectedEmployee.date_of_appointment}
              </div>
              <div>
                <strong>Base Pay:</strong> {selectedEmployee.emp_base_pay}
              </div>
              
            <div>
                <strong>Mode:</strong>{" "}
                {
                  workModes.find(
                    (mode) => mode.id === selectedEmployee.work_mode_id
                  )?.work_mode || "N/A"
                }
              </div>
            </div>
          </>
        ) : (
          <p className="text-center text-gray-500">No Staff selected.</p>
        )}
      </Modal>

      {/* Pagination */}
      {!loading && employeeList.length > 0 && (
        <div className="flex justify-center items-center mt-4 space-x-2 mb-15 lg:mb-0">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-purple-500 text-white rounded disabled:bg-gray-300"
          >
            Prev
          </button>

          {[...Array(totalPages).keys()].map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page + 1)}
              className={`px-3 py-1 rounded ${currentPage === page + 1
                ? "bg-purple-700 text-white"
                : "bg-white border border-purple-400 text-purple-700"
                }`}
            >
              {page + 1}
            </button>
          ))}

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-purple-700 text-white rounded disabled:bg-gray-300"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default EmployeeData;
