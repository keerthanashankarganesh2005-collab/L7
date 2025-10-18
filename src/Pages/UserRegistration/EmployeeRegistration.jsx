
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { IoEyeSharp } from "react-icons/io5";
import { BsEyeSlashFill } from "react-icons/bs";
import { motion } from 'framer-motion';
import Apis from '../../Networking/apis';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function EmployeeRegistration() {
    const [userRefId, setUserRefId] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const navigate = useNavigate();

    const togglePassword = () => setShowPassword(prev => !prev);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        setError('');
        setSuccess('');

        Apis.register({
            user_ref_id: userRefId,
            email: email,
            password: password,
        })
            .then((response) => {
                if (response.status === 201) {
                    toast.success('🎉 Account successfully created! Redirecting...', {
                        position: "top-end",
                        autoClose: 3000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                        progress: undefined,
                        theme: "colored",
                    });
                    setSuccess('Registration successful! Redirecting...');
                    setTimeout(() => {
                        navigate('/');
                    }, 2000);
                } else {
                    setError('Unexpected response from server.');
                }
            })
            .catch((error) => {
                if (error.response?.status === 409) {
                    setError('Account already registered.');
                } else if (error.response?.status === 404) {
                    setError('User not found. Please check your Staff Code and Email.');
                } else {
                    setError('Registration failed. Please try again.');
                }
            });
    };

    return (
      <div className="relative min-h-screen bg-gradient-to-br from-gray-300 via-gray-100 to-gray-200  flex items-center justify-center px-4 py-8 md:py-0 ">
        <ToastContainer />

        {/* Back Button */}
        <div className="absolute top-6 md:top-8 left-6  z-10 ">
          <Link
            to="/"
            className="bg-red-500 text-white font-bold px-4 py-2 mt-4 rounded-full hover:bg-red-600 transition-all duration-300 shadow-lg"
          >
            ← Back
          </Link>
        </div>

        {/* Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-sm md:max-w-md bg-white mt-8 p-4 md:p-6 rounded-3xl shadow-2xl"
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="text-center text-3xl md:text-3xl font-bold text-gray-800 mb-6"
          >
            Register Now
          </motion.h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Employee Code */}
            <div>
              <label className="text-md md:text-lg font-semibold text-gray-700">
                Staff Code:
              </label>
              <input
                type="text"
                value={userRefId}
                onChange={(e) => setUserRefId(e.target.value)}
                required
                className="w-full border-0 border-b-2 outline-none border-gray-300 bg-white/80 px-4 py-3 text-md md:text-lg focus:border-purple-600 transition-all duration-300"
                placeholder="Enter your code"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-md md:text-lg font-semibold text-gray-700">
                Email:
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border-0 border-b-2 outline-none border-gray-300 bg-white/80 px-4 py-3 text-md md:text-lg focus:border-purple-600 transition-all duration-300"
                placeholder="Enter your email"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <label className="text-md md:text-lg font-semibold text-gray-700">
                New Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border-0 border-b-2 outline-none border-gray-300 bg-white/80 px-4 py-3 text-md md:text-lg focus:border-purple-600 transition-all duration-300"
                placeholder="Enter new password"
              />
              <button
                type="button"
                onClick={togglePassword}
                className="absolute inset-y-0 right-4 top-9"
              >
                {showPassword ? (
                  <IoEyeSharp size={20} />
                ) : (
                  <BsEyeSlashFill size={20} />
                )}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <label className="text-md md:text-lg font-semibold text-gray-700">
                Confirm Password
              </label>
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full border-0 border-b-2 outline-none border-gray-300 bg-white/80 px-4 py-3 text-md md:text-lg focus:border-purple-600 transition-all duration-300"
                placeholder="Confirm your password"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute inset-y-0 right-4 top-9"
              >
                {showConfirmPassword ? (
                  <IoEyeSharp size={20} />
                ) : (
                  <BsEyeSlashFill size={20} />
                )}
              </button>
            </div>

            {/* Feedback Messages */}
            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-500"
              >
                {error}
              </motion.p>
            )}

            {success && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-green-600"
              >
                {success}
              </motion.p>
            )}

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full px-6 py-3 text-md md:text-lg font-semibold bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white rounded-2xl shadow-xl transition-all duration-300"
            >
              Set Password
            </motion.button>
          </form>
        </motion.div>
      </div>
    );
}

export default EmployeeRegistration;
