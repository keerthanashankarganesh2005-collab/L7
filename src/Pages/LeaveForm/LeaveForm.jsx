

import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Apis from "../../Networking/apis";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function LeaveForm() {
  const location = useLocation();

  const [userRefId, setUserRefId] = useState("");
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    type: "Sick Leave",
    day_type: "",
    from: "",
    to: "",
    reason: "",
  });

  useEffect(() => {
    // Fetch user info to get user_ref_id
    Apis.userinfo()
      .then((response) => {
        const id = response.data?.user_ref_id || "";
        setUserRefId(id);
      })
      .catch((error) => {
        console.error("Error fetching user info:", error);
        toast.error("❌ Failed to fetch user information", {
          position: "top-center",
          autoClose: 3000,
          theme: "colored",
        });
      })
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!userRefId) {
      toast.error("User ID is missing. Please try again.", {
        position: "top-center",
        autoClose: 3000,
        theme: "colored",
      });
      return;
    }

    const fromDate = new Date(form.from);
    const toDate = new Date(form.to);

    if (toDate < fromDate) {
      alert("To Date cannot be earlier than From Date.");
      return;
    }

    if (form.reason.trim().length < 5) {
    toast.error("❌ Reason must be at least 5 characters long.", {
      position: "top-center",
      autoClose: 3000,
      theme: "colored",
    });
    return;
  }
    const payload = {
      user_ref_id: userRefId,
      leave_from_date: form.from,
      leave_to_date: form.to,
      day_type: form.day_type,
      leave_type: form.type,
      leave_reason: form.reason,
    };

    Apis.leave_request(payload, {
      headers: {
        "Content-Type": "application/json",
        Accept: "/",
      },
    })
      .then(() => {
        toast.success("✅ Leave request submitted successfully!", {
          position: "top-center",
          autoClose: 3000,
          theme: "colored",
        });
        setForm({
          type: "Sick Leave",
          day_type: "",
          from: "",
          to: "",
          reason: "",
        });
      })
      .catch((error) => {
        console.error("Submit error:", error);
        toast.error("❌ Error submitting leave request", {
          position: "top-end",
          autoClose: 3000,
          theme: "colored",
        });
      });
  };

  const today = new Date().toISOString().split("T")[0];

  if (loading) {
    return <div className="text-center text-xl mt-20">Loading user info...</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen flex items-center justify-center p-6 relative bg-gray-500"
    >
      <ToastContainer />

      <form
        onSubmit={handleSubmit}
        className="bg-gradient-to-br from-gray-900 via-gray-700 to-gray-800 backdrop-blur-2xl border border-white/30 rounded-3xl p-6 w-full max-w-xl shadow-2xl mt-10"
      >
        <h2 className="text-2xl font-bold text-white text-center mb-8 drop-shadow-md">
          Request Leave
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-5">
          <div>
            <label className="text-white block mb-1 font-medium">
              Day Type
            </label>
            <select
              name="day_type"
              value={form.day_type}
              onChange={handleChange}
              required
              className="w-full  p-2 text-white    border-b border-white outline-none"
            >
              <option value="" className="text-black">
                Select Day Type
              </option>
              <option value="Full-Day" className="text-black">
                Full-Day
              </option>
              <option value="Half-Day" className="text-black">
                Half-Day
              </option>
            </select>
          </div>

          <div>
            <label className="text-white block mb-1 font-medium">
              Leave Type
            </label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="w-full p-2 text-white border-b border-white outline-none"
            >
              <option value="Sick Leave" className="text-black">
                Sick Leave
              </option>
              <option value="Casual Leave" className="text-black">
                Casual Leave
              </option>
              <option value="Vacation" className="text-black">
                Vacation
              </option>
              <option value="Personal Leave" className="text-black">
                Personal Leave
              </option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-5">
          <div>
            <label className="text-white block mb-1 font-medium">
              From Date
            </label>
            <input
              name="from"
              type="date"
              value={form.from}
              onChange={handleChange}
              min={today}
              required
              className="w-full p-2  text-white border-b border-white outline-none"
            />
          </div>
          <div>
            <label className="text-white block mb-1 font-medium">To Date</label>
            <input
              name="to"
              type="date"
              value={form.to}
              onChange={handleChange}
              min={form.from || today}
              required
              className="w-full  p-2 text-white border-b border-white outline-none"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="text-white block mb-1 font-medium">Reason</label>
          <textarea
            name="reason"
            value={form.reason}
            onChange={handleChange}
            rows="4"
            required
            className="w-full  p-2 text-white border-b border-white outline-none"
            placeholder="Explain your reason..."
          />
        </div>

        <Link
          to="/leaveHistory"
          state={{ userRefId }}
          className="block text-center text-white font-semibold underline mb-4"
        >
          View Previous Leave Requests →
        </Link>

        <motion.button
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white font-bold shadow-xl transition"
        >
          Submit Request
        </motion.button>
      </form>
    </motion.div>
  );
}
