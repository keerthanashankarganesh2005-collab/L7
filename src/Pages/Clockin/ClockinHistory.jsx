import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Apis from "../../Networking/apis";

export default function ClockHistoryPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const userRefId = location.state?.userRefId;

  const [clockHistory, setClockHistory] = useState([]);
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userRefId) {
      setError("User reference ID not found.");
      setLoading(false);
      return;
    }

    Apis.allClockingHistory({ user_ref_id: userRefId })
      .then((res) => {
        const sortedData = res.data.sort(
          (a, b) => new Date(b.clock_in) - new Date(a.clock_in)
        );
        setClockHistory(sortedData);

        if (res.data.length > 0 && res.data[0].name) {
          setUserName(res.data[0].name);
        }

        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching clocking history:", err.response?.data || err.message);
        setError("Failed to fetch clocking history. Please try again later.");
        setLoading(false);
      });
  }, [userRefId]);

  const formatDate = (dateTime) => {
    if (!dateTime) return "--";
    const date = new Date(dateTime);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const formatTimeOnly = (dateTime) =>
    dateTime ? new Date(dateTime).toLocaleTimeString() : "--";

  const getStatus = (entry) => {
    if (entry.clock_out) return "Clocked Out";
    if (entry.clock_in) return "Clocked In";
    return "Not Clocked";
  };

  const getStatusColor = (status) => {
    if (status === "Clocked Out") return "bg-green-600";
    if (status === "Clocked In") return "bg-yellow-500";
    return "bg-gray-400";
  };

  const getClockInColor = (dateTime) => {
    if (!dateTime) return "text-gray-600";
    const date = new Date(dateTime);
    const hour = date.getHours();
    const minute = date.getMinutes();
    return hour > 10 || (hour === 10 && minute > 11)
      ? "text-red-600"
      : "text-green-600";
  };

  return (
    <div className="w-full min-h-screen font-medium bg-gray-400 px-4 py-6 md:px-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Clock-In / Clock-Out History</h1>
          {userName && (
            <p className="text-sm text-gray-600 mt-1">
              User: <span className="font-semibold">{userName}</span>
            </p>
          )}
        </div>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 md:mt-0 bg-gradient-to-r from-[#1f25e8] to-[#02040b] text-white px-4 py-2 rounded-full transition"
        >
          ← Back to Clock In
        </button>
      </div>

      {loading ? (
        <p className="text-gray-700 text-center">Loading clocking history...</p>
      ) : error ? (
        <p className="text-center text-red-600 font-semibold">{error}</p>
      ) : clockHistory.length === 0 ? (
        <p className="text-center text-red-600 font-semibold">No clocking records found.</p>
      ) : (
        <>
          <div className="hidden lg:flex p-3 text-center font-semibold text-xs text-white uppercase bg-gradient-to-br from-gray-700 via-gray to-gray-800 tracking-widest rounded">
            {["S.No", "Date", "Clock In Time", "Clock Out Time", "Status"].map(
              (item, i) => (
                <div key={i} className="flex-1">{item}</div>
              )
            )}
          </div>

          <div className="max-h-[30rem] overflow-auto mt-2 bg-white rounded shadow">
            {clockHistory.map((entry, index) => {
              const clockInDate = formatDate(entry.clock_in);
              const clockInTime = formatTimeOnly(entry.clock_in);
              const clockOutTime = formatTimeOnly(entry.clock_out);
              const status = getStatus(entry);
              const statusColor = getStatusColor(status);
              const clockInColor = getClockInColor(entry.clock_in);

              return (
                <div
                  key={entry.id || index}
                  className="flex flex-col lg:flex-row border-b border-gray-300 text-sm text-gray-700"
                >
                  <div className="flex-1 py-2 px-2 text-start lg:text-center">
                    <span className="lg:hidden font-semibold">S.No: </span>
                    {index + 1}
                  </div>
                  <div className="flex-1 py-2 px-2 text-start lg:text-center">
                    <span className="lg:hidden font-semibold">Clock In Date: </span>
                    {clockInDate}
                  </div>
                  <div className={`flex-1 py-2 px-2 text-start lg:text-center ${clockInColor}`}>
                    <span className="lg:hidden font-semibold">Clock In Time: </span>
                    {clockInTime}
                  </div>
                  <div className="flex-1 py-2 px-2 text-start lg:text-center">
                    <span className="lg:hidden font-semibold">Clock Out Time: </span>
                    {clockOutTime}
                  </div>
                  <div className="flex-1 py-2 px-2 text-center">
                    <span
                      className={`px-2 py-1 rounded text-white text-xs ${statusColor}`}
                    >
                      {status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
