
import React , { useEffect, useState } from "react";
import { FaCheck, FaEye } from "react-icons/fa";
import { MdFileDownload } from "react-icons/md";
import Modal from 'react-modal';
import dayjs from "dayjs";
import Apis from "../../Networking/apis";
import DateRangePicker from "../../Component/DateRangePicker";
import { toast, ToastContainer } from 'react-toastify';


const NotClockedTable = () => {
  const [notClockedData, setNotClockedData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [loading, setLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [approvalUser, setApprovalUser] = useState(null);
  const [isApprovalModalOpen, setIsApprovalModalOpen] = useState(false);
  const [statusCode, setStatusCode] = useState("");
  const [statusList, setStatusList] = useState([]);

  const fetchData = () => {
    setLoading(true);
    const params = {
      query: searchTerm,
      ...(statusCode && { status_code: statusCode }),
      ...(dateRange.length === 2 && {
fromDate: dateRange?.[0] ? dayjs(dateRange[0]).format("YYYY-MM-DD") : "",
      toDate: dateRange?.[1] ? dayjs(dateRange[1]).format("YYYY-MM-DD") : "",
      }),
    };

    Apis.clockingRecord(params)
      .then((res) => setNotClockedData(res.data))
      .catch((err) => console.error("Failed to fetch data", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    Apis.statusCode()
      .then((res) => setStatusList(res.data))
      .catch((err) => console.error("Failed to fetch status list", err));
  }, []);

  useEffect(() => {
    fetchData();
  }, [searchTerm, dateRange, statusCode]);

  const handleDownload = () => {
    const params = new URLSearchParams({
      query: searchTerm,
      ...(statusCode && { status_code: statusCode }),
      ...(dateRange.length === 2 && {
        fromDate: dayjs(dateRange[0]).format("YYYY-MM-DD"),
        toDate: dayjs(dateRange[1]).format("YYYY-MM-DD"),
      }),
    }).toString();

    const url = `${Apis.baseURL}/admin/clocking/records/download?${params}`;
    window.open(url, "_blank");
  };

  const handleDateChange = (dates) => {
    if (dates && dates.length === 2) {
      setDateRange(dates);
    } else {
      setDateRange([]);
    }
  };

  const openModal = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedUser(null);
    setIsModalOpen(false);
  };

  const openApprovalModal = (user) => {
    setApprovalUser(user);
    setIsApprovalModalOpen(true);
  };

  const closeApprovalModal = () => {
    setApprovalUser(null);
    setIsApprovalModalOpen(false);
  };

  const confirmApproval = () => {
    if (!approvalUser?.attendance_id || !approvalUser?.user_ref_id) return;

    const payload = {
      attendance_id: approvalUser.attendance_id,
      user_ref_id: approvalUser.user_ref_id,
    };

    Apis.clockingVerification(payload)
      .then(() => {
        setNotClockedData((prev) =>
          prev.filter((item) => item.id !== approvalUser.id)
        );
        closeApprovalModal();
         fetchData();
      })
      
      .catch((err) => {
        const responseData = err.response?.data;
        toast(`Approval failed: ${responseData?.message || "Please try again."}`);
      });
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "--";
    const date = new Date(dateStr);
    return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return "--";
    return new Date(timeStr).toLocaleTimeString();
  };

  const getStatusLabel = (code) => {
    const found = statusList.find((s) => s.status_code === code);
    return found ? found.status_label : "Unknown";
  };

  return (
    <div className="w-full min-h-screen px-4 py-6">
      <ToastContainer/>
      <h1 className="text-2xl font-bold text-center mb-4">
        Clocking Records (Pending)
      </h1>

      {/* Filters */}
      <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-4 rounded-lg shadow-md border border-blue-100">
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by name..."
          className="w-full md:w-max-full flex-1 px-4 py-2 border-b border-violet-300 outline-none text-sm"
        />

        <select
          value={statusCode}
          onChange={(e) => setStatusCode(e.target.value)}
          className="px-4 py-2 w-full md:w-70 lg:w-80 border border-blue-400 shadow-2xl rounded bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white text-sm"
        >
          <option className="text-black" value="">
            All Statuses
          </option>
          {statusList.map((status) => (
            <option
              className="text-black"
              key={status.status_code}
              value={status.status_code}
            >
              {status.status_label}
            </option>
          ))}
        </select>

        <div className="flex gap-5 items-center">
          <DateRangePicker
            value={dateRange}
            onChange={(range) => {
              if (range && range.length === 2) {
                setDateRange(range);
              }
            }}
          />        </div>

        <button
          onClick={handleDownload}
          className="text-purple-600 text-2xl"
          title="Download Report"
        >
          <MdFileDownload />
        </button>
      </div>

      {/* Table Header */}
      <div className="hidden lg:flex mt-6 p-3 bg-gradient-to-br from-gray-700 via-gray to-gray-800 text-white font-semibold text-xs rounded uppercase tracking-wider">
        {[
          "S.No",
          "Name",
          "Staff ID",
          "Clock Date",
          "Clock In Time",
          "Status",
          "Action",
        ].map((head) => (
          <div key={head} className="flex-1 text-center">
            {head}
          </div>
        ))}
      </div>

      {/* Table Body */}
      <div className="mt-2 max-h-[28rem] overflow-auto no-scrollbar">
        {loading ? (
          <div className="text-center py-8 text-purple-600 animate-pulse">
            Loading...
          </div>
        ) : notClockedData.length > 0 ? (
          notClockedData.map((item, index) => {
            const clockIn = item.clock_in;
            const clockDate = formatDate(clockIn);
            const clockInTime = formatTime(clockIn);

            return (
              <div
                key={item.id || index}
                className="flex flex-col lg:flex-row border-b bg-white text-sm text-gray-700"
              >
                <div className="flex-1 py-2 text-center">{index + 1}</div>
                <div className="flex-1 py-2 text-center">
                  {item.name || "Unknown"}
                </div>
                <div className="flex-1 py-2 text-center">
                  {item.user_ref_id}
                </div>
                <div className="flex-1 py-2 text-center">{clockDate}</div>
                <div className="flex-1 py-2 text-center">{clockInTime}</div>
                <div className="flex-1 py-2 text-center text-red-600 font-medium">
                  {getStatusLabel(item?.clock_status)}
                </div>
                <div className="flex-1 py-2 text-center space-x-2">
                  <button
                    onClick={() => openApprovalModal(item)}
                    className="p-2"
                  >
                    <FaCheck className="text-green-500" />
                  </button>
                  <button
                    onClick={() => openModal(item)}
                    className="text-purple-600 p-2"
                  >
                    <FaEye />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center text-red-600 mt-4 italic">
            No clocking data found.
          </div>
        )}
      </div>

      {/* Approval Modal */}
      {approvalUser && isApprovalModalOpen && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-md shadow-lg max-w-lg w-full relative mx-4 sm:mx-auto mt-20">
            <button
              onClick={closeApprovalModal}
              className="absolute top-2 right-2 text-gray-600 hover:text-red-500 text-xl"
            >
              ✖
            </button>

            <h2 className="text-xl font-bold mb-4 text-green-700">
              Confirm Clocking Approval
            </h2>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-800 mb-4">
              <div>
                <strong>Name:</strong> {approvalUser.name}
              </div>
              <div>
                <strong>Status:</strong>{" "}
                {getStatusLabel(approvalUser.clock_status)}
              </div>
              <div>
                <strong>User Ref ID:</strong> {approvalUser.user_ref_id}
              </div>
              <div>
                <strong>Attendance ID:</strong> {approvalUser.attendance_id}
              </div>
            </div>

            <div className="flex justify-end space-x-4">
              <button
                onClick={closeApprovalModal}
                className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={confirmApproval}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {isModalOpen &&  selectedUser && (
        <Modal
          isOpen={isModalOpen}
          onRequestClose={closeModal}
          contentLabel="User Details"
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
          <h2 className="text-xl font-bold mb-4 text-blue-700">User Details</h2>
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-800">
            <div>
              <strong>Name:</strong> {selectedUser.name}
            </div>
            <div>
              <strong>User ID:</strong> {selectedUser.user_ref_id}
            </div>
            <div>
              <strong>Clock Date:</strong> {formatDate(selectedUser.clock_in)}
            </div>
            <div>
              <strong>Clock In Time:</strong>{" "}
              {formatTime(selectedUser.clock_in)}
            </div>
            <div>
              <strong>Status:</strong>{" "}
              {getStatusLabel(selectedUser.clock_status)}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default NotClockedTable;
