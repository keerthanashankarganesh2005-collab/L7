

import React, { useEffect, useState } from "react";
import { useNavigate, Link } from 'react-router-dom';
import { FaEdit } from "react-icons/fa";
import { MdFileDownload } from "react-icons/md";
import { saveAs } from "file-saver";
import DeleteUser from "../CurdForEmployee/DeleteButton";
import Apis from "../../Networking/apis";
import { toast, ToastContainer } from 'react-toastify';


const NonITData = () => {
  const navigate = useNavigate();
  const [nonITList, setNonITList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
   const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedNonIt, setSelectedNonIt] = useState(null);
    const [workModes, setWorkModes] = useState([]);
      const [selectedWorkMode, setSelectedWorkMode] = useState(null);
    

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const openModal = (nonit) => {
    setSelectedNonIt(nonit);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedNonIt(null);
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
    const handleModeChange = (nonitId, newModeId) => {
      // Optimistically update UI
      setNonITList((prev) =>
        prev.map((nonit) =>
          nonit.non_it_member_id === nonitId
            ? { ...nonit, work_mode_id: newModeId }
            : nonit
        )
      );
  
      Apis.updateWorkMode({ user_ref_id: nonitId, work_mode_id: newModeId })
        .then(() => {
          fetchIntern(); // Optional: comment this if you don't want to refetch
        })
        .catch((err) => {
          console.error("Update failed:", err);
          fetchIntern(); // Optional rollback
        });
    };
  
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 600);
    return () => clearTimeout(timeout);
  }, [searchTerm]);

  useEffect(() => {
    Apis.nonIT()
      .then(response => {
        setNonITList(response.data);
      })
      .catch(err => {
        console.error("Error fetching Non IT data", err);
      });
  }, []);

  useEffect(() => {
    setCurrentPage(1); // Reset to page 1 when search term changes
  }, [debouncedSearch]);

  const filteredList = nonITList.filter(item =>
    item.full_name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  // Pagination calculations
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredList.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredList.length / itemsPerPage);

  const handleDeleteSuccess = (id) => {
    setNonITList(prev => prev.filter(item => item.non_it_member_id !== id));
  };

  const handleDownload = () => {
    if (filteredList.length === 0) return toast("No data to download");

    const csvRows = [
      ["Name", "Mobile", "Email", "Role"],
      ...filteredList.map(emp => [
        emp.full_name,
        emp.mobile_number,
        emp.email,
        emp.role_type
      ]),
    ];

    const csvContent = csvRows.map(row => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8" });
    saveAs(blob, "nonit_data.csv");
  };

  return (
    <div className="w-full min-h-screen md:px-6 md:py-8 px-2 py-4">
      <ToastContainer/>
      <h1 className="text-3xl font-extrabold text-gray-800 text-center mb-6">Non IT Data</h1>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-4 rounded-lg shadow-md border border-blue-100 mb-4">
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search Non IT..."
          className="w-full md:w-max-full px-4 py-2 border-b-1 border-violet-300 outline-none text-sm "
        />

        <div className="relative">
          <button onClick={() => setShowDropdown(!showDropdown)} className="bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white w-90 md:w-40 px-4 py-2 rounded-md text-sm">
            User Types ▼
          </button>
          {showDropdown && (
            <div className="absolute mt-2 bg-white border border-gray-200 rounded shadow-lg w-44 z-20">
              <Link to="/staffData" className="block px-4 py-2 text-sm hover:bg-blue-50">IT</Link>
              <Link to="/interns" className="block px-4 py-2 text-sm hover:bg-blue-50">Interns</Link>
              <Link to="/trainees" className="block px-4 py-2 text-sm hover:bg-blue-50">Trainees</Link>
              <Link to="/nonIT" className="block px-4 py-2 text-sm hover:bg-blue-50">Non IT</Link>
            </div>
          )}
        </div>

        <button onClick={handleDownload} className="text-purple-700 hover:text-purple-900 text-2xl" title="Download Report">
          <MdFileDownload className="item-center ml-45 md:ml-0" />
        </button>
      </div>

      {/* TABLE HEADER */}
      <div className="hidden lg:flex p-3.5 text-center font-semibold text-xs text-white uppercase bg-gradient-to-br from-gray-700 via-gray to-gray-800 tracking-widest">
        {["S.No", "Name", "Mobile",  "Position",  "Salary","Mode", "Action"].map((item, i) => (
          <div key={i} className="flex-1">{item}</div>
        ))}
      </div>

      {/* TABLE BODY */}
      <div className="max-h-[26rem] overflow-auto no-scrollbar">
        {currentItems.length > 0 ? (
          currentItems.map((item, i) => (
            <div key={item.non_it_member_id} className="flex flex-col lg:flex-row border-b border-gray-300 bg-white text-gray-600 text-sm">
              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-14 ml-2">S.No: </span>{indexOfFirstItem + i + 1}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-12 ml-2">Name:  </span>{item.full_name}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-10 ml-2">Mobile: </span>{item.mobile_number}
              </div>
              {/* <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-7 ml-2">ID: </span>{item.non_it_member_id}
              </div> */}
              {/* <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-12 ml-2">Email: </span>{item.email}
              </div> */}
              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold ml-2 mr-8">Position: </span>{item.role_type}
              </div>
              {/* <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-2 ml-2">BloodGroup: </span>{item.blood_group}
              </div> */}
              <div className="flex-1 text-start lg:text-center py-2 text-sm ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-13 ml-2">Salary: </span>{item.base_pay}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 ms-2 lg:ms-0">
                <span className="lg:hidden font-semibold mr-10 ml-2">
                  Mode :{" "}
                </span>
                <select
                  value={item.work_mode_id}
                  onChange={(e) =>
                    handleModeChange(item.non_it_member_id, e.target.value)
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
                <div className="inline-flex items-center space-x-2 justify-center mt-2 md:mt-0 mb-10 md:mb-0 ">
                    <button
                    onClick={() => openModal(item)}
                    className="text-purple-600 hover:text-purple-800"
                    aria-label="View Details"
                  >
                    <FaEye />
                  </button>
                  <Link
                    to={`/edit/${item.non_it_member_id}`}
                    className="px-1 py-1 rounded inline-block text-center"
                  >
                    <FaEdit  className="text-yellow-500"/>
                  </Link>
                  <DeleteUser id={item.non_it_member_id} roleType="Non-IT" onDeleteSuccess={handleDeleteSuccess} />
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-red-600 italic mt-4">No Non IT data available.</p>
        )}
      </div>

 {/* Tailwind Modal */}
{isModalOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
    <div className="bg-white p-6 rounded-lg shadow-lg max-w-2xl w-full relative mx-4">
      <button
        onClick={closeModal}
        className="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-xl"
        aria-label="Close Modal"
      >
        &times;
      </button>

      {selectedNonIt ? (
        <>
          <h2 className="text-2xl font-bold mb-4 text-purple-700">
            Non IT Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-800">
            <div>
              <strong>Name:</strong> {selectedNonIt.full_name}
            </div>
            <div>
              <strong>Mobile:</strong> {selectedNonIt.mobile_number}
            </div>
            <div>
              <strong>NonIT ID:</strong> {selectedNonIt.non_it_member_id}
            </div>
            <div>
              <strong>Email:</strong> {selectedNonIt.email}
            </div>
            <div>
              <strong>Position:</strong> {selectedNonIt.role_type}
            </div>
            <div>
              <strong>Department:</strong> {selectedNonIt.member_department}
            </div>
            <div>
              <strong>Blood Group:</strong> {selectedNonIt.blood_group}
            </div>
            <div>
              <strong>Basics:</strong> {selectedNonIt.base_pay}
            </div>
            <div>
              <strong>Mode:</strong>{" "}
              {workModes.find(
                (mode) => mode.id === selectedNonIt.work_mode_id
              )?.work_mode || "N/A"}
            </div>
          </div>
        </>
      ) : (
        <p className="text-center text-gray-500">No non it selected.</p>
      )}
    </div>
  </div>
)}

      {/* PAGINATION CONTROLS */}
      {filteredList.length > 0 && (
        <div className="flex justify-center items-center mt-4 space-x-2">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-purple-500 text-white rounded disabled:bg-gray-300"
          >
            Prev
          </button>
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index + 1)}
              className={`px-3 py-1 rounded ${
                currentPage === index + 1 ? "bg-purple-700 text-white" : "bg-white border border-purple-400 text-purple-700"
              }`}
            >
              {index + 1}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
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

export default NonITData;
