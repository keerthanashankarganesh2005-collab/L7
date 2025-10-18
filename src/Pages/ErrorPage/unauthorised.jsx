import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiLock, FiArrowLeft } from 'react-icons/fi';
import { deleteCookie } from '../../Utils/Cookies';

const Unauthorized = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-lg w-full text-center"
      >
        {/* 401 Icon */}
        <motion.div
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-9xl text-purple-500 mb-4 inline-block"
        >
          <FiLock />
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4"
        >
          401 - Unauthorized Access
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-gray-600 mb-8"
        >
          You don't have permission to view this page. If you believe this is an error,
          please contact your administrator.
        </motion.p>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
           <Link  to='/login'
                onClick={() => {
                  deleteCookie("accessToken");
                  localStorage.removeItem("accessToken");
                  window.location.href = "/";
                }}
className="inline-flex items-center justify-center px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"              >
<FiArrowLeft className="mr-2" />
            Go to Home              </Link>
          {/* <Link
            to="/login"
            className="inline-flex items-center justify-center px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
          >
            <FiArrowLeft className="mr-2" />
            Go to Home
          </Link> */}
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <FiArrowLeft className="mr-2" />
            Go Back
          </button>
        </motion.div>

        {/* Decorative Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-12 text-gray-400 text-sm"
        >
          <p>Need access? Contact support or an admin.</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Unauthorized;
