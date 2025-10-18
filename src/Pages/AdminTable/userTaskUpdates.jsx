
import React, { useState, useEffect } from "react";
import Apis from "../../Networking/apis";
import DateRangePicker from "../../Component/DateRangePicker";
import { MdFileDownload } from "react-icons/md";
import { FaEye } from "react-icons/fa";

import dayjs from "dayjs";
import { saveAs } from "file-saver";

const AdminTaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [roles, setRoles] = useState([]);
  const [selectedRoleId, setSelectedRoleId] = useState(null);
  // const [taskStatus, setTaskStatus] = useState("");
  const [statusList, setStatusList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedStatusFilter, setSelectedStatusFilter] = useState(null);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);



  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(timeout);
  }, [search]);

  useEffect(() => {
    Apis.roleType()
      .then((res) => setRoles(res.data))
      .catch((err) => console.error("Role fetch error", err));

    Apis.taskStatus()
      .then((res) => setStatusList(res.data))
      .catch((err) => console.error("Status fetch error", err));
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [debouncedSearch, selectedRoleId, dateRange, selectedStatusFilter]);

  const fetchTasks = () => {
    setLoading(true);

    const params = {
      search: debouncedSearch || "",
      fromDate: dateRange?.[0] ? dayjs(dateRange[0]).format("YYYY-MM-DD") : "",
      toDate: dateRange?.[1] ? dayjs(dateRange[1]).format("YYYY-MM-DD") : "",
      roleType: selectedRoleId || "",
      ...(selectedStatusFilter && { task_status_id: selectedStatusFilter.status_id }),
    };


    Apis.adminAllTask(params)
      .then((res) => setTasks(res.data))
      .catch((err) => console.error("Task fetch error", err))
      .finally(() => setLoading(false));
  };

  const getStatusName = (id) => {
    return statusList.find((s) => s.status_id === Number(id))?.status_name || "—";
  };

  const getStatusColor = (id) => {
    switch (Number(id)) {
      case 3:
        return "bg-green-600";
      case 2:
        return "bg-yellow-500";
      case 4:
        return "bg-gray-600";
      case 1:
      default:
        return "bg-red-500";
    }
  };

  const handleDownload = () => {
    if (tasks.length === 0) return alert("No data to download");

    const headers = ["Name", "User ID", "Project", "Detail", "Status", "Notes"];
    const rows = tasks.map((item) => [
      item.user_name || "—",
      item.user_ref_id || "—",
      item.project_name || "—",
      item.task_detail,
      getStatusName(item.task_status_id),
      item.task_notes || "—",
    ]);

    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    saveAs(blob, "admin_tasks.csv");
  };

  return (
    <div className="w-full h-full font-medium bg-grey-100 px-4 py-6 md:px-8">
      <h1 className="text-3xl font-semibold text-gray-800 text-center mb-6">
        User Task List
      </h1>

      {/* Filter Panel */}
      <div className=" w-full flex flex-col lg:flex-row items-start md:items-center justify-between gap-4 bg-white p-4 rounded-lg shadow-md border border-blue-300">
        <input
          type="search"
          placeholder="Search by name or ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full lg:w-[16rem] xl:w-[40rem]  px-4 py-2 border-b-1 border-violet-300 outline-none text-sm  "
        />
        {/* dropdown for all roles */}
        <div className="relative text-center">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white w-90 md:w-40 px-4 py-2 rounded-md text-sm  "
          >
            {selectedRoleId
              ? roles.find((r) => r.role_type === selectedRoleId)?.role_type ||
              "All Roles"
              : "All Roles"}{" "}
            ▼
          </button>

          {showDropdown && (
            <div className="absolute mt-2 bg-white border border-gray-200 rounded shadow-lg w-44 z-20  ">
              <button
                onClick={() => {
                  setSelectedRoleId(null);
                  setShowDropdown(false);
                }}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-blue-50"
              >
                All Roles
              </button>
              {roles.map((role) => (
                <button
                  key={role.role_type}
                  onClick={() => {
                    setSelectedRoleId(role.role_type);
                    setShowDropdown(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-blue-50"
                >
                  {role.role_type}
                </button>
              ))}
            </div>
          )}
        </div>
        {/* dropdown for status type */}
        <div className="relative  ">
          <button
            onClick={() => setShowStatusDropdown(!showStatusDropdown)}
            className="bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white w-90 md:w-40 px-4 py-2 rounded-md text-sm"
          >
            {selectedStatusFilter?.status_name || "All Statuses"} ▼
          </button>

          {showStatusDropdown && (
            <div className="absolute mt-2 bg-white border border-gray-200 rounded shadow-lg w-44 z-20">
              <button
                onClick={() => {
                  setSelectedStatusFilter(null);
                  setShowStatusDropdown(false);
                }}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-blue-50"
              >
                All Statuses
              </button>
              {statusList.map((status) => (
                <button
                  key={status.status_id}
                  onClick={() => {
                    setSelectedStatusFilter(status);
                    setShowStatusDropdown(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-blue-50"
                >
                  {status.status_name}
                </button>
              ))}
            </div>
          )}
        </div>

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
          title="Download Task Data"
        >
          <MdFileDownload />
        </button>
      </div>

      {/* Table Header */}
      <div className="hidden lg:flex p-3 text-center font-semibold text-xs text-white uppercase bg-gradient-to-br from-gray-700 via-gray to-gray-800 tracking-widest rounded mt-4">
        {["Name", "User ID", "Project",  "Status", "Action"].map(
          (head, i) => (
            <div key={i} className="flex-1">
              {head}
            </div>
          )
        )}
      </div>

      {/* Table Content */}
      <div className="max-h-[26rem] overflow-auto mt-2">
        {loading ? (
          <div className="text-center py-10 text-purple-600 font-semibold animate-pulse">
            Loading task data...
          </div>
        ) : tasks.length > 0 ? (
          tasks.map((item, index) => (
            <div
              key={index}
              className="flex flex-col lg:flex-row border-b border-gray-300 bg-white text-gray-700 text-sm"
            >
              <div className="flex-1 text-start lg:text-center py-2 px-3">
                <span className="lg:hidden font-semibold mr-2">Name: </span>{" "}
                {item.user_name || "—"}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 px-3">
                <span className="lg:hidden font-semibold mr-2">User ID: </span>
                {item.user_ref_id || "—"}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 px-3">
                <span className="lg:hidden font-semibold mr-2">Project: </span>
                {item.project_name || item.project_id}
              </div>
              {/* <div className="flex-1 text-start lg:text-center py-2 px-3">
                <span className="lg:hidden font-semibold mr-2">Detail: </span>{" "}
                {item.task_detail}
              </div> */}
              <div className="flex-1 text-start lg:text-center py-2 px-3">

                <span className="lg:hidden font-semibold mr-2">Status: </span>
                <span
                  className={`px-1 py-1 rounded text-xs text-white ${getStatusColor(
                    item.task_status_id
                  )}`}
                >
                  {getStatusName(item.task_status_id)}
                </span>
              </div>
              {/* <div className="flex-1 text-start lg:text-center py-2 px-3">
                <span className="lg:hidden font-semibold mr-2">Notes: </span>{" "}
                {item.task_notes || "—"}
              </div> */}
              <div className="flex-1 text-center py-1 px-1">
                <button
                  onClick={() => {
                    setSelectedTask(item);
                    setIsModalOpen(true);
                  }}
                  className="text-purple-600 hover:text-purple-800"
                  title="View Task"
                >
                  <FaEye />
                </button>
              </div>

            </div>
          ))
        ) : (
          <p className="text-center text-red-500 italic mt-4">
            No tasks found for selected filters.
          </p>
        )}
      </div>
      {isModalOpen && selectedTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 bg-opacity-50">
          <div className="bg-white rounded-lg shadow-lg max-w-xl w-full p-6 relative">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-2 text-gray-600 hover:text-red-600"
            >
              ✖
            </button>

            <h2 className="text-xl font-bold text-purple-700 mb-4">Task Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
              <div><strong>Name:</strong> {selectedTask.user_name || "—"}</div>
              <div><strong>User ID:</strong> {selectedTask.user_ref_id || "—"}</div>
              <div><strong>Project:</strong> {selectedTask.project_name || selectedTask.project_id || "—"}</div>
              <div><strong>Detail:</strong> {selectedTask.task_detail || "—"}</div>
              <div><strong>Notes:</strong> {selectedTask.task_notes || "—"}</div>
              <div><strong>Status:</strong> {getStatusName(selectedTask.task_status_id)}</div>
              <div><strong>From Date:</strong> {dayjs(dateRange[0]).format("YYYY-MM-DD")}</div>
              <div><strong>To Date:</strong> {dayjs(dateRange[1]).format("YYYY-MM-DD")}</div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminTaskList;
