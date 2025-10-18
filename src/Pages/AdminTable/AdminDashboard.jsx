
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiUsers, FiUserPlus, FiUserCheck, FiClock  } from "react-icons/fi";
import { Link } from "react-router-dom";
import Apis from "../../Networking/apis";

const Dashboard = () => {
  const [stats, setStats] = useState({
    employees: 0,
    interns: 0,
    trainees: 0,
    clockedIn: 0,
    pendingClockings: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Apis.dashboard()
      .then((res) => {
        const data = res.data[0] || {};

        setStats({
          employees: data.employee_count || 0,
          interns: data.intern_count || 0,
          trainees: data.trainee_count || 0,
          clockedIn: data.clocking_count || 0,
          pendingClockings: data.verification_count || 0,
        });

        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching dashboard counts:", err);
        setError("Failed to load dashboard data");
        setLoading(false);
      });
  }, []);

  const statCards = [
    {
      label: "Total IT Staffs",
      value: stats.employees,
      icon: <FiUsers size={24} />,
      color: "bg-blue-500",
      link: "/staffData",
      description: "View all staffs",
    },
    {
      label: "Interns",
      value: stats.interns,
      icon: <FiUserPlus size={24} />,
      color: "bg-green-500",
      link: "/interns",
      description: "View all interns",
    },
    {
      label: "Trainees",
      value: stats.trainees,
      icon: <FiUserCheck size={24} />,
      color: "bg-purple-500",
      link: "/trainees",
      description: "View all trainees",
    },
    {
      label: "Pending Clockings",
      value: stats.pendingClockings,
      icon: <FiUserCheck size={24} />,
      color: "bg-red-500",
      link: "/clockApproval",
      description: "Approve pending clock-ins",
    },
    {
      label: "Currently Clocked In",
      value: stats.clockedIn,
      icon: <FiClock size={24} />,
      color: "bg-yellow-500",
      link: "/userClockinData",
      description: "View attendance records",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-sky-100 to-blue-50">
        <div className="text-md md:text-xl text-gray-600">
          Loading dashboard data...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-sky-100 to-blue-50">
        <div className="text-md md:text-lg text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full px-4 py-4 md:py-6 bg-gradient-to-br from-blue-50 via-sky-100 to-blue-50 min-h-screen"
    >
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-xl md:text-5xl font-serif text-center mb-8 md:mb-12 text-gray-800 px-4"
        >
          Welcome to Admin Dashboard
        </motion.h1>

        {/* Mobile View */}
        <div className="md:hidden space-y-4 px-4">
          {statCards.map((stat, index) => (
            <Link key={index} to={stat.link} className="block">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-xl shadow-md text-white ${stat.color}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-white/20 rounded-full">{stat.icon}</div>
                    <div>
                      <div className="text-xl font-bold">{stat.value}</div>
                      <div className="text-sm font-medium">{stat.label}</div>
                    </div>
                  </div>
                  <div className="text-xs text-white/80 italic">{stat.description}</div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* Desktop View */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-4">
          {statCards.map((stat, index) => (
            <Link key={index} to={stat.link} className="block">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`p-6 rounded-xl shadow-md text-white ${stat.color} h-full`}
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="p-3 bg-white/20 rounded-full">{stat.icon}</div>
                    <div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-sm font-medium">{stat.label}</div>
                    </div>
                  </div>
                  <div className="text-sm text-white/80 italic mt-auto">
                    {stat.description}
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
