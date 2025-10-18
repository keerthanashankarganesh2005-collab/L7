
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Pulse from "../../Component/file";
import Apis from "../../Networking/apis";
import { toast, ToastContainer } from 'react-toastify';
// import { FaRegUser } from "react-icons/fa";
// import { FaClock } from "react-icons/fa";
import { FaRegClock } from "react-icons/fa";


export default function ClockInOut() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [clockInTime, setClockInTime] = useState(null);
  const [clockOutTime, setClockOutTime] = useState(null);
  const [userName, setUserName] = useState('');
  const [workmode, setworkMode] = useState('on-site');
  const [userRefId, setUserRefId] = useState("");
  const [modeOfWork, setModeOfWork] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLate, setIsLate] = useState(false);

  const workModeMap = {
    1: "on-site",
    2: "remote",
    3: "Hybrid"
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const isToday = (someDate) => {
    const today = new Date();
    return (
      someDate.getDate() === today.getDate() &&
      someDate.getMonth() === today.getMonth() &&
      someDate.getFullYear() === today.getFullYear()
    );
  };

  useEffect(() => {
    Apis.userinfo()
      .then((res) => {
        const data = res.data;
        const id = data?.user_ref_id || "Unknown";
        setUserRefId(id);
        setUserName(data?.name);
        setworkMode(data?.work_mode)
        setModeOfWork(workModeMap[data?.work_mode_id]);

        if (id !== "Unknown") {
          return Apis.clocking({
            clock_data: "get-clock-data",
            user_ref_id: id,
          });
        } else {
          throw new Error("Invalid user ID");
        }
      })
      .then((res) => {
        const data = res.data;
        setClockInTime(data.clock_In ? new Date(data.clock_In) : null);
        setClockOutTime(data.clock_Out ? new Date(data.clock_Out) : null);
      })
      .catch((err) => {
        console.error("Error during initialization:", err);
      });
  }, []);

  const isAfterTenTen = (date) => {
    const hour = date.getHours();
    const minute = date.getMinutes();
    return hour > 10 || (hour === 10 && minute >= 11);
  };

  const handleClockIn = () => {
    if (isSubmitting) return;

    if (clockInTime && isToday(clockInTime)) {
      toast("You have already clocked in today.");
      return;
    }

    setIsSubmitting(true);
    const now = new Date();
    const late = isAfterTenTen(now);
    setIsLate(late);

    const completeClockIn = () => {
      Apis.clocking({
        clock_data: "clock-in",
        user_ref_id: userRefId,
      })
        .then(() => {
          setClockInTime(now);
          setClockOutTime(null);
        })
        .catch((error) => {
          // console.log(error.response.data)
          toast(error.response?.data?.error);
        })
        .finally(() => {
          setIsSubmitting(false);
        });
    };

    if (modeOfWork === "remote" || modeOfWork === "Hybrid") {
      completeClockIn();
    } else if (modeOfWork === "on-site") {
      if (!navigator.geolocation) {
        toast("Location services are not supported on this device.");
        setIsSubmitting(false);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const inOffice = checkIfInOffice(latitude, longitude);

          if (inOffice) {
            completeClockIn();
          } else {
            toast("You must be near the office to clock in.");
            setIsSubmitting(false);
          }
        },
        () => {
          toast("Unable to access your location.");
          setIsSubmitting(false);
        }
      );
    } else {
      toast("Work mode is not assigned. Contact admin.");
      setIsSubmitting(false);
    }
  };

  const handleClockOut = () => {
    if (isSubmitting) return;

    if (!clockInTime || !isToday(clockInTime)) {
      toast("You need to clock in first today.");
      return;
    }

    if (clockOutTime && isToday(clockOutTime)) {
      toast("You have already clocked out today.");
      return;
    }

    const now = new Date();
    const hoursWorked = (now - new Date(clockInTime)) / (1000 * 60 * 60);

    if (hoursWorked < 6) {
      setShowConfirmModal(true);
    } else {
      submitClockOut();
    }
  };

  const submitClockOut = () => {
    setIsSubmitting(true);

    const now = new Date();
    Apis.clocking({
      clock_data: "clock-out",
      user_ref_id: userRefId,
    })
      .then(() => {
        setClockOutTime(now);
        setShowConfirmModal(false);
      })
      .catch((error) => {
        toast(error.response?.data?.error || "Clock Out Failed.");
        setShowConfirmModal(false);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const getGreeting = () => {
    const currentHour = new Date().getHours();
    if (currentHour < 12) return "Good morning";
    if (currentHour < 18) return "Good afternoon";
    return "Good evening";
  };

  const dailyQuotes = [
    "Let’s log your time and stay productive today.",
    "Small steps every day lead to big results.",
    "Productivity is never an accident—it’s the result of commitment.",
    "Win the morning, win the day.",
    "Do something today your future self will thank you for.",
    "Success is the sum of small efforts repeated daily.",
    "Stay focused and never give up.",
    "Make each day your masterpiece.",
    "Discipline is the bridge between goals and accomplishment.",
    "You don’t have to be extreme, just consistent.",
  ];

  const getDailyQuote = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    return dailyQuotes[dayOfYear % dailyQuotes.length];
  };

  const formatTime = (date) =>
    date ? new Date(date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "--:--";

  const isClockedInToday = clockInTime && isToday(clockInTime);
  const isClockedOutToday = clockOutTime && isToday(clockOutTime);
  const isClockInButton =
    !isClockedInToday || (isClockedInToday && isClockedOutToday);

  const OFFICE_LOCATION = {
    latitude: 19.041782,
    longitude: 72.861708,
  };

  function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  function deg2rad(deg) {
    return deg * (Math.PI / 180);
  }

  const checkIfInOffice = (lat, lon) => {
    const distance = getDistanceFromLatLonInKm(
      lat,
      lon,
      OFFICE_LOCATION.latitude,
      OFFICE_LOCATION.longitude
    );
    return distance <= 0.1;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-6 md:py-0 font-Barlow backdrop-blur-md"
     style={{backgroundImage: 'url("https://images.unsplash.com/photo-1708724195876-1156245fce21?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170")'}}>
       <div className="absolute inset-0 backdrop-blur-md bg-black/10"></div>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="md:min-h-screen w-full md:max-w-xxl flex items-center justify-center px-4 py-4 relative overflow-hidden "
    >
              <ToastContainer />
      
      <div className="relative bg-gradient-to-br from-gray-900 via-gray-700 to-gray-900 backdrop-blur-3xl border border-white/30 mt-8 mb-8 md:mb-0 rounded-3xl p-4 md:p-6 shadow-2xl w-full max-w-[80vw] md:max-w-3xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <motion.div
              className="text-white text-xl md:text-2xl font-semibold italic tracking-widest"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {getGreeting()}..., {userName} 
            </motion.div>
            <motion.p
              className="text-gray-300 mt-2 text-xs md:text-sm font-medium tracking-wider"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {getDailyQuote()}
            </motion.p>
          </div>

          <Link
            to="/clockHistory"
            state={{ userRefId }}
            className="text-center font-medium px-4 py-2 text-gray-300 rounded-2xl bg-gradient-to-r from-[#1f25e8] to-[#02040b] transition duration-300 w-max"
          >
            View Clock History
          </Link>
        </div>

        <motion.div
          className="text-center text-base  md:text-2xl mt-10 font-mono text-gray-300 drop-shadow-lg"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          {currentTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: '2-digit' })}
        </motion.div>
        <motion.div
          className="text-center text-base md:text-sm font-mono text-white drop-shadow-lg mb-5"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          {modeOfWork !== 'on-site' ? modeOfWork : ""}

        </motion.div>
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 w-full">
          <motion.div
            className="w-full mr-70 md:mr-60 max-w-[130px] md:max-w-[150px]"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >

            <Pulse

              onClick={!isSubmitting ? (isClockInButton ? handleClockIn : handleClockOut) : null}
              label={isSubmitting ? "Please wait..." : isClockInButton ? "Clock In" : "Clock Out"}
              loading={isSubmitting}
              disabled={isSubmitting}
            />


            {/* <Pulse
                onClick={isClockInButton ? handleClockIn : handleClockOut}
                label={isClockInButton ? "Clock In" : "Clock Out"}
              /> */}

          </motion.div>

          <div className="flex flex-col gap-3 w-full max-w-[250px] text-white text-center text-sm md:text-base">
            <div className="bg-black/20 p-2 rounded-xl shadow-inner backdrop-blur-md">
              <p className="font-medium"><FaRegClock className="bg-green-400 rounded-full"/>Clocked In At</p>
              <p className="text-lg font-bold mt-1">
                {formatTime(clockInTime)}
              </p>
            </div>
            <div className="bg-black/30 p-2 rounded-xl shadow-inner backdrop-blur-md">
              <p className="font-medium"><FaRegClock className="bg-red-400 rounded-full"/> Clocked Out At</p>
              <p className="text-lg font-bold mt-1">
                {formatTime(clockOutTime)}
              </p>
            </div>

            {isLate && (
              <p className="text-yellow-400 text-sm font-medium text-center">
                ⚠️ You clocked in after 10:10 AM
              </p>
            )}
          </div>
        </div>
      </div>

      {showConfirmModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/20 bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-1/3 max-w-full">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Confirm Clock Out
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              You are clocking out before completing 6 hours. Are you sure you
              want to proceed?
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition"
              >
                Cancel
              </button>
              <button
                onClick={submitClockOut}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
              >
                Yes, Clock Out
              </button>
            </div>
          </div>
        </div>
      )}


    </motion.div>
    </div>
  );
}
