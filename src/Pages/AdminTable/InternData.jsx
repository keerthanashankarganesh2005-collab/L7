

import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaEdit, FaEye } from "react-icons/fa";
import { MdFileDownload } from "react-icons/md";
import { saveAs } from "file-saver";
import DeleteUser from "../CurdForEmployee/DeleteButton";
import Apis from "../../Networking/apis";
import { toast } from "react-toastify";

const InternData = () => {
  const navigate = useNavigate();
  const [internList, setInternList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIntern, setSelectedIntern] = useState(null);
  const [workModes, setWorkModes] = useState([]);
  const [selectedWorkMode, setSelectedWorkMode] = useState(null);


  const itemsPerPage = 10;

  const openModal = (intern) => {
    setSelectedIntern(intern);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedIntern(null);
  };

  // Fetch work modes
  useEffect(() => {
    Apis.workMode()
      .then((res) => {
        setWorkModes(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch work modes:", err);
      });
  }, []);

  // Handle mode change per intern
  const handleModeChange = (internId, newModeId) => {
    // Optimistically update UI
    setInternList((prev) =>
      prev.map((intern) =>
        intern.member_id === internId
          ? { ...intern, work_mode_id: newModeId }
          : intern
      )
    );

    Apis.updateWorkMode({ user_ref_id: internId, work_mode_id: newModeId })
      .then(() => {
        fetchIntern(); // Optional: comment this if you don't want to refetch
      })
      .catch((err) => {
        console.error("Update failed:", err);
        fetchIntern(); // Optional rollback
      });
  };

  // Debounce search input
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 600);
    return () => clearTimeout(timeout);
  }, [searchTerm]);

  // Fetch interns
  useEffect(() => {
    fetchIntern();
    setCurrentPage(1);
  }, [debouncedSearchTerm, selectedWorkMode]);

  const params = {
    search: debouncedSearchTerm,
    
  };

  const fetchIntern = () => {
    setLoading(true);
    Apis.intern(params)
      .then((res) => {
        setInternList(res.data);
      })
      .catch((err) => {
        console.error("Error fetching interns:", err.response?.data || err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentInterns = internList.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(internList.length / itemsPerPage);

  const handleDeleteSuccess = (id) => {
    setInternList((prev) => prev.filter((item) => item.member_id !== id));
    fetchIntern();
  };

  const handleDownload = () => {
    if (internList.length === 0) return toast("No data to download");

    const csvRows = [
      ["Name", "Mobile", "Email", "Role"],
      ...internList.map((item) => [
        item.member_name,
        item.member_MobileNo,
        item.member_email,
        item.member_role,
      ]),
    ];

    const csvContent = csvRows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8" });
    saveAs(blob, "interns_data.csv");
  };

  return (
    <div className="w-full min-h-screen md:px-6 md:py-8 px-2 py-4">
      <h1 className="text-3xl font-extrabold text-gray-800 text-center mb-6">
        Intern Data
      </h1>

      {/* Header Controls */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-4 rounded-lg shadow-md border border-blue-100 mb-4">
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search interns..."
          className="w-full md:max-w-full px-4 py-2 border-b-1 border-violet-300 outline-none text-sm"
        />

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
                onClick={() => setShowDropdown(false)}
              >
                IT
              </Link>
              <Link
                to="/interns"
                className="block px-4 py-2 text-sm hover:bg-blue-50"
                onClick={() => setShowDropdown(false)}
              >
                Interns
              </Link>
              <Link
                to="/trainees"
                className="block px-4 py-2 text-sm hover:bg-blue-50"
                onClick={() => setShowDropdown(false)}
              >
                Trainees
              </Link>
              <Link
                to="/nonIT"
                className="block px-4 py-2 text-sm hover:bg-blue-50"
                onClick={() => setShowDropdown(false)}
              >
                Non IT
              </Link>
            </div>
          )}
        </div>

        <button
          onClick={handleDownload}
          className="text-purple-700 hover:text-purple-900 text-2xl"
          title="Download Report"
        >
          <MdFileDownload />
        </button>
      </div>

      {/* Table Header */}
      <div className="hidden lg:flex p-3.5 text-center font-semibold text-xs text-white uppercase bg-gradient-to-br from-gray-700 via-gray to-gray-800 tracking-widest">
        {["S.No", "Name", "Mobile", "Position", "Base Pay", "Mode", "Action"].map(
          (h, i) => (
            <div className="flex-1" key={i}>
              {h}
            </div>
          )
        )}
      </div>

      {/* Table Body */}
      <div className="max-h-[26rem] overflow-auto no-scrollbar">
        {loading ? (
          <div className="text-center py-10 text-purple-600 font-semibold animate-pulse">
            Loading updated data...
          </div>
        ) : currentInterns.length ? (
          currentInterns.map((item, i) => (
            <div
              key={item.member_id}
              className="flex flex-col lg:flex-row border-b border-gray-300 bg-white text-gray-600 text-sm"
            >
              <div className="flex-1 text-start lg:text-center py-2 ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-14 ml-2">
                  S.No:{" "}
                </span>
                {indexOfFirstItem + i + 1}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-12 ml-2">
                  Name:{" "}
                </span>
                {item.member_name}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-10 ml-2">
                  Mobile:{" "}
                </span>
                {item.member_MobileNo}
              </div>
              {/* <div className="flex-1 text-start lg:text-center py-2 ms-2 lg:ms-0">
                                <span className="lg:hidden font-semibold mr-10 ml-2">
                  Email:{" "}
                </span>
                {item.member_email}
              </div> */}

              <div className="flex-1 text-start lg:text-center py-2 ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold ml-2 mr-8">
                  Position:{" "}
                </span>
                {item.member_role}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-10 ml-2">Basic:{""} </span>
                {item.intern_fee}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-10 ml-2">
                  Mode :{" "}
                </span>
                <select
                  value={item.work_mode_id}
                  onChange={(e) =>
                    handleModeChange(item.member_id, e.target.value)
                  }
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
                    aria-label="View Details"
                  >
                    <FaEye />
                  </button>
                  <Link
                    to={`/edit/${item.member_id}`}
                    className="px-1 py-1 rounded inline-block text-center"
                    aria-label="Edit Intern"
                  >
                    <FaEdit className="text-yellow-500" />
                  </Link>
                  <DeleteUser
                    id={item.member_id}
                    roleType="Intern"
                    onClick={handleDeleteSuccess}
                  />
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-red-600 italic mt-4">
            No intern data available.
          </p>
        )}
      </div>

      {/* Modal */}
     {/* Tailwind Modal */}
{isModalOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 bg-opacity-50">
    <div className="bg-white p-6 rounded-lg shadow-lg max-w-2xl w-full relative mx-4">
             <button
          onClick={closeModal}
          className="absolute top-2 right-2 text-gray-600 hover:text-red-500"
        >
          ✖
        </button>

      {selectedIntern ? (
        <>
          <h2 className="text-2xl font-bold mb-4 text-purple-700">
            Intern Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-800">
            <div>
              <strong>Name:</strong> {selectedIntern.member_name}
            </div>
            <div>
              <strong>Mobile:</strong> {selectedIntern.member_MobileNo}
            </div>
            <div>
              <strong>Intern ID:</strong> {selectedIntern.member_id}
            </div>
            <div>
              <strong>Email:</strong> {selectedIntern.member_email}
            </div>
            <div>
              <strong>Position:</strong> {selectedIntern.member_role}
            </div>
            <div>
              <strong>Department:</strong> {selectedIntern.member_department}
            </div>
            <div>
              <strong>Blood Group:</strong> {selectedIntern.member_bloodgroup}
            </div>
            <div>
              <strong>Intern Fee:</strong> {selectedIntern.intern_fee}
            </div>
            <div>
              <strong>Mode:</strong>{" "}
              {workModes.find(
                (mode) => mode.id === selectedIntern.work_mode_id
              )?.work_mode || "N/A"}
            </div>
          </div>
        </>
      ) : (
        <p className="text-center text-gray-500">No intern selected.</p>
      )}
    </div>
  </div>
)}


      {/* Pagination */}
      {!loading && internList.length > 0 && (
        <div className="flex justify-center items-center mt-4 space-x-2 mb-20">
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
            className="px-3 py-1 bg-purple-500 text-white rounded disabled:bg-gray-300"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default InternData;
