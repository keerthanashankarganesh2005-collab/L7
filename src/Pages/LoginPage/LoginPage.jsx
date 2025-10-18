import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiUser, FiLock } from "react-icons/fi";
import { IoEyeSharp } from "react-icons/io5";
import { BsEyeSlashFill } from "react-icons/bs";
import { setCookie } from "../../Utils/Cookies";
import Logo from '../../assets/logo.png';
import Apis from "../../Networking/apis";


const LoginPage = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const togglePassword = () => setShowPassword((prev) => !prev);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    if (!userName || !password) {
      setErrorMessage("Email and password are required.");
      setIsLoading(false);
      return;
    }
    //const token = localStorage.getItem("accessToken");

    Apis.login(
      {
        email: userName,
        password: password
      })

      .then((loginResponse) => {
        const { token, role } = loginResponse?.data?.date || {};
        const message = loginResponse?.data?.message;

        if (!token || !role || message !== "Login successful") {
          throw new Error("Login failed. Please check your credentials.");
        }

        setCookie("accessToken", token);
        setCookie("role", role);
        

        // Navigate based on role
        if (role === "Manager") {
          navigate("/adminDashboard");
        } else if (["IT", "Intern", "Trainee","Non-IT"].includes(role)) {
          navigate("/clockin");

        } else {
          throw new Error("Unauthorized role.");
        }
      })
      .catch((err) => {
  console.error("Login error:", err);

  const status = err.response?.status;
  const errorMsg = err.response?.data?.message || err.message || "Login failed.";

  let userFriendlyMessage = errorMsg;

  if (status === 401) {
    userFriendlyMessage = "Unauthorized: Incorrect username or password.";
  } else if (status === 404) {
    userFriendlyMessage = "User not found.";
  } else if (status === 500) {
    userFriendlyMessage = "Server error. Please try again later.";
  }

  // Update state to show in the UI
  setErrorMessage(userFriendlyMessage);

  // Optionally also log or alert
  // alert(userFriendlyMessage);
})

      .finally(() => setIsLoading(false));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-6 md:py-0 font-Barlow"
     style={{backgroundImage: 'url("https://plus.unsplash.com/premium_photo-1702217998652-b9b795f52d5f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1332")'}}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="backdrop-blur-xl bg-black/80 border border-black/20 w-full max-w-md rounded-3xl shadow-2xl p-8 sm:p-10 space-y-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center"
        >
          {/* <img src={Logo} alt="logo" className="w-32 h-22 object-contain" /> */}
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-2xl md:text-3xl font-bold text-center text-gray-300"
        >
          Welcome Back
        </motion.h1>

        <motion.form
          onSubmit={handleLogin}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-5 "
        >
          <div className="relative">
            <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              placeholder="Email"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
              className="w-full pl-10 pr-3 py-3 text-md md:text-lg  outline-none border-b-2 border-gray-300 bg-white/80 focus:border-blue-600"
            />
          </div>

          <div className="relative">
            <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-10 pr-10 py-3 text-md md:text-lg   outline-none border-b-2 border-gray-300 bg-white/80 focus:border-blue-600"
            />
            <button
              type="button"
              onClick={togglePassword}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
            >
              {showPassword ? (
                <IoEyeSharp size={20} />
              ) : (
                <BsEyeSlashFill size={20} />
              )}
            </button>
          </div>

          {errorMessage && (
            <p className="text-red-600 text-sm text-center">{errorMessage}</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full px-6 py-3 text-md md:text-lg font-semibold text-white bg-gradient-to-r from-[#1e40af] to-[#1e40af] rounded-2xl shadow-xl ${
              isLoading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </motion.form>

        <div className="text-right">
          <Link to="/forgotpassword" className="text-sm text-blue-200">
            Forgot Password?
          </Link>
        </div>

        <div className="text-center pt-4">
          <span className="text-blue-200 text-sm">Don't have an account? </span>
          <Link
            to="/employeeRegister"
            className="text-indigo-600 text-sm font-semibold hover:underline"
          >
            Register Now
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;