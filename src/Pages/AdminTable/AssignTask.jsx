
import React, { useState, useEffect } from "react";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { DatePicker } from "antd";
import dayjs from "dayjs";
import Apis from "../../Networking/apis";
import { toast, ToastContainer } from 'react-toastify';

const { RangePicker } = DatePicker;

export default function ProjectAssignPage() {
  const [form, setForm] = useState({
    project_id: null,
    project_name: "",
    project_description: "",
    project_start_date: null,
    project_end_date: null,
    project_status_id: "",
  });

  const [dateRange, setDateRange] = useState([null, null]);
  const [statusOptions, setStatusOptions] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchStatusOptions();
    fetchProjects();
  }, []);

  const fetchStatusOptions = () => {
    Apis.projectType()
      .then((res) => setStatusOptions(res.data))
      .catch((err) => console.error("Status fetch error:", err));
  };

  const fetchProjects = () => {
    Apis.projectAll()
      .then((res) => {
        if (Array.isArray(res.data)) {
          setProjects(res.data);
        } else {
          console.error("Unexpected projectAll response format", res.data);
        }
      })
      .catch((err) => console.error("Project fetch error:", err));
  };

  const handleDateChange = (dates) => {
    if (!dates || !dates[0] || !dates[1]) return;
    const [start, end] = dates;
    setDateRange([start, end]);

    setForm((prev) => ({
      ...prev,
      project_start_date: start.toDate(), // Store as JS Date for API
      project_end_date: end.toDate(),
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const formatDate = (date) => (date ? dayjs(date).format("YYYY-MM-DD") : "");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.project_start_date || !form.project_end_date) {
      toast("Please select a valid date range.");
      return;
    }

    const payload = {
      project_name: form.project_name,
      project_description: form.project_description,
      project_start_date: formatDate(form.project_start_date),
      project_end_date: formatDate(form.project_end_date),
      project_status_id: Number(form.project_status_id),
    };

    const action = form.project_id
      ? Apis.updateProject({ ...payload, project_id: form.project_id })
      : Apis.createProject(payload);

    action
      .then(() => {
        resetForm();
        fetchProjects();
      })
      .catch((err) => {
        // console.error("API Error:", err?.response?.data || err.message);
        toast("Error: " + (err?.response?.data?.message || err.message));
      });
  };

  const handleEdit = (p) => {
    const start = dayjs(p.project_start_date);
    const end = dayjs(p.project_end_date);

    setForm({
      project_id: p.project_id,
      project_name: p.project_name,
      project_description: p.project_description,
      project_start_date: start.toDate(),
      project_end_date: end.toDate(),
      project_status_id: p.project_status_id,
    });

    setDateRange([start, end]);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this project?")) return;

    if (!id) {
      toast("Invalid project ID.");
      return;
    }

    Apis.deleteProject({ project_id: id })
      .then(() => fetchProjects())
      .catch((err) => {
        const errorMessage = err?.response?.data?.message || err.message;
        console.error("Delete Error:", errorMessage);
        toast("Delete failed: " + errorMessage);
      });
  };

  const resetForm = () => {
    setForm({
      project_id: null,
      project_name: "",
      project_description: "",
      project_start_date: null,
      project_end_date: null,
      project_status_id: "",
    });
    setDateRange([null, null]);
  };

  return (
    <div className="w-full min-h-screen bg-grey-100 px-4 py-6 md:p-20">
      <ToastContainer/>
      <h2 className="text-2xl font-semibold mb-6 text-purple-800 text-center">
        Create Project
      </h2>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-6 rounded shadow-md"
      >
        <input
          name="project_name"
          placeholder="Project Name"
          value={form.project_name}
          onChange={handleChange}
          className="p-2 border-b-1 border-violet-300 outline-none rounded"
          required
        />

        <select
          name="project_status_id"
          value={form.project_status_id}
          onChange={handleChange}
          className="p-2 border-b-1 border-violet-300 outline-none rounded"
          required
        >
          <option value="" disabled>
            Select Status
          </option>
          {statusOptions.map((s) => (
            <option key={s.id} value={s.id}>
              {s.status_label}
            </option>
          ))}
        </select>

        <textarea
          name="project_description"
          placeholder="Project Description"
          value={form.project_description}
          onChange={handleChange}
          className="md:col-span-2 p-2 border-b-1 border-violet-300 outline-none rounded resize-y"
          rows="3"
          required
        />

        <div className="md:col-span-2">
          <RangePicker
            onChange={handleDateChange}
            value={dateRange}
            format="YYYY-MM-DD"
            style={{ width: "100%" }}
          />
        </div>

        <button
          type="submit"
          className="md:col-span-2 bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded mt-2"
        >
          {form.project_id ? "Update Project" : "Create Project"}
        </button>
      </form>

      {/* Project List */}
      <div className="hidden lg:flex mt-10 py-3.5 text-center font-semibold text-xs text-white uppercase bg-gradient-to-br from-gray-700 via-gray to-gray-800 tracking-widest rounded">
        {["Name", "Description", "Start – End", "Status", "Actions"].map(
          (item, i) => (
            <div key={i} className="flex-1">
              {item}
            </div>
          )
        )}
      </div>

      <div className="max-h-[10rem] overflow-x-auto mt-4 ">
        {projects.length > 0 ? (
          projects.slice(16, 19).map((item, i) => (
            <div
              key={i}
              className="flex flex-col lg:flex-row border-b border-gray-300 bg-white text-gray-700 text-sm"
            >
              <div className="flex-1 text-start lg:text-center py-2 px-3">
                <span className="lg:hidden font-semibold mr-3">Name: </span>
                {item.project_name}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 px-3">
                <span className="lg:hidden font-semibold mr-3">
                  Description:{" "}
                </span>
                {item.project_description}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 px-3">
                <span className="lg:hidden font-semibold mr-3">
                  Start – End:{" "}
                </span>
                {dayjs(item.project_start_date).format("YYYY-MM-DD")} –{" "}
                {dayjs(item.project_end_date).format("YYYY-MM-DD")}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 px-3">
                <span className="lg:hidden font-semibold mr-3">Status: </span>
                {item.status_label}
              </div>
              <div className="flex-1 text-center py-2 space-x-2">
                <button
                  onClick={() => handleEdit(item)}
                  className="px-1 py-1 rounded inline-block text-center"
                >
                  <FaEdit className="text-yellow-500" />
                </button>
                <button
                  onClick={() => handleDelete(item.project_id)}
                  className="px-1 py-1 rounded"
                >
                  <MdDelete className="text-red-600" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-red-600 italic mt-4">
            No project data available.
          </p>
        )}
      </div>
    </div>
  );
}