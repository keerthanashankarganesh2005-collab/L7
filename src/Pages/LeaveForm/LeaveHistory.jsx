import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Apis from "../../Networking/apis";

export default function LeaveHistoryPage() {
  const location = useLocation();
  const navigate = useNavigate();
   const userRefId = location.state?.userRefId || "";
  const [leaveHistory, setLeaveHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userRefId) {
      setError("User reference ID not found.");
      setLoading(false);
      return;
    }

    Apis.leave_request_all
      ( {
        user_ref_id: userRefId,
      })
      .then((res) => {
        setLeaveHistory(res.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching leave history:", err);
        setError("Failed to fetch leave history. Please try again later.");
        setLoading(false);
      });
  }, [userRefId]);

  return (
    <div className="w-full min-h-screen font-medium px-4 py-6 md:px-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-purple-800">Leave History</h1>
        <button
          onClick={() => navigate(-1)}
          className="bg-purple-700 text-white px-4 py-2 rounded hover:bg-purple-800 transition"
        >
          ← Back
        </button>
      </div>

      {loading ? (
        <p className="text-center text-gray-600">Loading leave history...</p>
      ) : error ? (
        <p className="text-center text-red-600 font-semibold">{error}</p>
      ) : leaveHistory.length === 0 ? (
        <p className="text-center text-red-600 font-semibold">
          No leave records found.
        </p>
      ) : (
        <>
          {/* Table Header */}
          <div className="hidden lg:flex p-3 text-center font-semibold text-xs text-white uppercase bg-gradient-to-br from-gray-700 via-gray to-gray-800 tracking-widest rounded">
            {["S.No", "From", "To", "Type", "Day", "Reason"].map((item, i) => (
              <div key={i} className="flex-1">
                {item}
              </div>
            ))}
          </div>

          {/* Table Rows */}
          <div className="max-h-[30rem] overflow-auto mt-2 bg-white rounded shadow">
            {leaveHistory.map((leave, index) => (
              <div
                key={leave.id || index}
                className="flex flex-col lg:flex-row border-b border-gray-300 text-sm text-gray-700"
              >
                <div className="flex-1 py-2 px-2 text-start lg:text-center">
                  <span className="lg:hidden font-semibold">S.No: </span>
                  {index + 1}
                </div>
                <div className="flex-1 py-2 px-2 text-start lg:text-center">
                  <span className="lg:hidden font-semibold">From: </span>
                  {leave.leave_from_date?.split("T")[0]}
                </div>
                <div className="flex-1 py-2 px-2 text-start lg:text-center">
                  <span className="lg:hidden font-semibold">To: </span>
                  {leave.leave_to_date?.split("T")[0]}
                </div>
                <div className="flex-1 py-2 px-2 text-start lg:text-center">
                  <span className="lg:hidden font-semibold">Type: </span>
                  {leave.leave_type}
                </div>
                <div className="flex-1 py-2 px-2 text-start lg:text-center">
                  <span className="lg:hidden font-semibold">Day: </span>
                  {leave.day_type}
                </div>
                <div className="flex-1 py-2 px-2 text-start lg:text-center">
                  <span className="lg:hidden font-semibold">Reason: </span>
                  {leave.leave_reason}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}