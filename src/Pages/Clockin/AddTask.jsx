
import React, { useEffect, useState } from 'react';
import { FaEdit } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';
import Apis from '../../Networking/apis';
import { toast, ToastContainer } from 'react-toastify';

export default function AddTask() {
  const [form, setForm] = useState({
    task_id: '',
    user_ref_id: '',
    project_id: '',
    task_detail: '',
    task_status_id: '',
    task_notes: '',
  });

  const [projectList, setProjectList] = useState([]);
  const [statusList, setStatusList] = useState([]);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchUserInfo();
    fetchProjects();
    fetchTasks();
    fetchTaskStatus();
  }, []);

  const fetchUserInfo = () => {
    Apis.userinfo()
      .then(res => {
        const userRefId = res.data.user_ref_id;
        if (userRefId) {
          setForm(prev => ({ ...prev, user_ref_id: userRefId }));
        } else {
          console.warn('user_ref_id not found in user-info');
        }
      })
      .catch(err => {
        console.error('User info fetch error:', err?.response?.data || err.message);
        alert('Failed to fetch user info');
      });
  };

  const fetchProjects = () => {
    Apis.projectList()
      .then(res => setProjectList(res.data))
      .catch(err => console.error('Project fetch error:', err));
  };

  const fetchTasks = () => {
    Apis.allTask()
      .then(res => {
        const sorted = res.data.sort(
          (a, b) => new Date(b.end_date) - new Date(a.end_date)
        );
        setTasks(sorted);
      })
      .catch(err => console.error('Tasks fetch error:', err));
  };

  const fetchTaskStatus = () => {
    Apis.taskStatus()
      .then(res => setStatusList(res.data))
      .catch(err => {
        console.error('Status fetch error:', err?.response?.data || err.message);
        alert('Failed to fetch task statuses');
      });
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm(prev => ({
      task_id: '',
      user_ref_id: prev.user_ref_id,
      project_id: '',
      task_detail: '',
      task_status_id: '',
      task_notes: '',
    }));
  };

  const handleSubmit = e => {
    e.preventDefault();

    const {
      user_ref_id,
      project_id,
      task_detail,
      task_status_id,
      task_notes,
      task_id,
    } = form;

    if (!user_ref_id) {
      alert('User information not loaded yet. Please try again.');
      return;
    }

    if (!project_id || !task_detail || !task_status_id) {
      alert('Please fill in all required fields.');
      return;
    }

    if (task_id && Number(task_status_id) === 1 && !task_notes.trim()) {
      alert('Notes are required when status is "In Progress" during update.');
      return;
    }

    const taskStatusName = statusList.find(
      s => s.status_id === Number(task_status_id)
    )?.status_name || '';

    const payload = {
      user_ref_id,
      project_id: Number(project_id),
      task_detail,
      task_status_id: Number(task_status_id),
      task_status: taskStatusName,
      ...(task_notes.trim() && { task_notes }),
    };

    const action = task_id
  ? Apis.taskUpdate({ ...payload, task_id })
  : Apis.taskCreate(payload);

action
  .then(() => {
    resetForm();
    fetchTasks();
  })
  .catch(error => {
    const message = error.response?.data?.error || "Something went wrong";
    
    // Optional: handle known errors differently
    if (message.includes("Previous task is not completed")) {
      toast("Please complete your existing task before adding a new one.");
    } else {
      alert("Error: " + message);
    }

    // You could also log it or display it in the UI instead of alert()
    console.error("Task Error:", message);
  });

  };
const hasIncompleteTask = tasks.some(task => task.status !== 'completed');

  const handleEdit = task => {
    setForm(prev => ({
      ...prev,
      task_id: task.task_id,
      project_id: task.project_id,
      task_detail: task.task_detail,
      task_status_id: task.task_status_id,
      task_notes: task.task_notes || '',
    }));
  };

  const handleDelete = id => {
    if (!window.confirm('Delete this task?')) return;

    Apis.taskDelete({ task_id: id })
      .then(() => fetchTasks())
      .catch(err => {
        console.error('Delete Error:', err?.response?.data || err.message);
        alert('Delete failed: ' + (err?.response?.data?.message || err.message));
      });
  };

  const getStatusNameById = id => {
    return statusList.find(s => s.status_id === Number(id))?.status_name || id;
  };

  return (
    <div className="w-full h-screen px-4 py-6 md:p-20 bg-gray-500">
              <ToastContainer />

      <h2 className="text-2xl font-semibold mb-6 text-gray-100 text-center">
        {form.task_id ? "Update Task" : "Create Task"}
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-300 p-6 rounded shadow-md"
      >
        <select
          name="project_id"
          value={form.project_id}
          onChange={handleChange}
          className="p-2 outline-none border-b border-gray-300 rounded"
          required
        >
          <option value="">Select Project</option>
          {projectList.map((p) => (
            <option key={p.project_id} value={p.project_id}>
              {p.project_name}
            </option>
          ))}
        </select>

        <select
          name="task_status_id"
          value={form.task_status_id}
          onChange={handleChange}
          className="p-2 outline-none border-b border-gray-300 rounded"
          required
        >
          <option value="">Select Status</option>
          {statusList.map((status) => (
            <option key={status.status_id} value={status.status_id}>
              {status.status_name}
            </option>
          ))}
        </select>

        <textarea
          name="task_detail"
          placeholder="Task Detail"
          value={form.task_detail}
          onChange={handleChange}
          className="md:col-span-2 p-2 outline-none border-b border-gray-300 rounded resize-y"
          rows="3"
          required
        />

        <input
          name="task_notes"
          placeholder="Task Notes"
          value={form.task_notes}
          onChange={handleChange}
          className="md:col-span-2 p-2 outline-none border-b border-gray-300 rounded"
        />

        <button
          type="submit"     

          className="md:col-span-2 bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white py-2 px-4 rounded mt-2"
        >
          {form.task_id ? "Update Task" : "Create Task"}
        </button>
      </form>

      {/* Task List */}
      <div className="hidden lg:flex mt-10 py-3.5 text-center font-semibold text-xs text-white uppercase  bg-gradient-to-br from-gray-700 via-gray to-gray-800 tracking-widest rounded">
        {["Project", "Task Detail", "Status", "Notes", "Actions"].map(
          (item, i) => (
            <div key={i} className="flex-1">
              {item}
            </div>
          )
        )}
      </div>

      <div className="max-h-[26rem] overflow-auto no-scrollbar mt-2">
        {tasks.length > 0 ? (
          tasks.map((item, i) => (
            <div
              key={i}
              className="flex flex-col lg:flex-row border-b border-gray-300 bg-white text-gray-700 text-sm"
            >
              <div className="flex-1 text-start lg:text-center py-2 px-3">
                <span className="lg:hidden font-semibold mr-2">Project: </span>
                {item.project_name || item.project_id}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 px-3">
                <span className="lg:hidden font-semibold mr-2">Task: </span>
                {item.task_detail}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 px-3">
                <span className="lg:hidden font-semibold mr-2">Status: </span>
                {getStatusNameById(item.task_status_id)}
              </div>
              <div className="flex-1 text-start lg:text-center py-2 px-3">
                <span className="lg:hidden font-semibold mr-2">Notes: </span>
                {item.task_notes || "—"}
              </div>
              <div className="flex-1 text-center py-2 space-x-2">
                <button
                  onClick={() => handleEdit(item)}
                  className=" px-2 py-1 rounded"
                >
                  <FaEdit className="text-yellow-500" />
                </button>
                <button
                  onClick={() => handleDelete(item.task_id)}
                  className=" px-1 py-1 rounded"
                >
                  <MdDelete className="text-red-600" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-red-600 italic mt-4">
            No task data available.
          </p>
        )}
      </div>
    </div>
  );
}
