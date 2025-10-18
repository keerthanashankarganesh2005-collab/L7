
import React, { useState } from 'react';
import { useNavigate ,Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Apis from '../../Networking/apis';

const inputStyle = "w-full border-0 border-b-2 mt-2  border-gray-300 bg-white/80 px-4 py-3 text-lg focus:border-purple-600 focus:ring-0 focus:outline-none";
const buttonStyle =
  "w-full px-6 py-3 mt-6 text-lg font-semibold bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white rounded-2xl shadow-xl hover:scale-105 active:scale-100 transition-all duration-300";

function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSendOTP = (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    if (!email) {
      setMessage("Please enter your email.");
      setLoading(false);
      return;
    }

    if (!validateEmail(email)) {
      setMessage("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    Apis.reset_password({ email, otpData: "", newPassword: "" })
      .then((response) => {
        const msg = response?.data?.message?.toLowerCase();
        if (msg && msg.includes("otp sent")) {
          toast.success("✅ OTP sent to your email.");
          setStep(2);
        } else {
          setMessage(response.data.message || "Failed to send OTP.");
        }
      })
      .catch((error) => {
        const errorMsg = error.response?.data?.message || "Error sending OTP.";
        toast.error(errorMsg);
      })
      .finally(() => setLoading(false));
  };

  const handleVerifyAndReset = (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    if (!otp || otp.length !== 4) {
      setMessage("Please enter a valid 4-digit OTP.");
      setLoading(false);
      return;
    }

    if (!newPassword || !confirmPassword) {
      setMessage("Please fill both password fields.");
      setLoading(false);
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("Passwords do not match.");
      setLoading(false);
      return;
    }

    Apis.reset_password({
      email,
      otpData: otp,
      newPassword
    })
      .then((response) => {
        const msg = response?.data?.message?.toLowerCase();
        if (msg && msg.includes("updated")) {
          toast.success("✅ Password reset successful! Redirecting...");
          setTimeout(() => navigate('/'), 1500);
        } else {
          setMessage(response.data.message || "Verification or password reset failed.");
        }
      })
      .catch((error) => {
        const errorMsg = error.response?.data?.message || "Error during reset process.";
        toast.error(errorMsg);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="flex items-center px-4 justify-center min-h-screen bg-gradient-to-br from-gray-300 via-gray-100 to-gray-200  py-20">
      <ToastContainer />

 <div className="absolute top-3  md:top-6 left-4 z-20">
    <Link  to='/login'
      // onClick={() => {
      //   deleteCookie("accessToken");
      //   localStorage.removeItem("accessToken");
      //   window.location.href = "/";
      // }}
      className="text-white font-bold px-3 py-2 rounded-xl bg-black/40 backdrop-blur-md hover:bg-black/60 transition duration-300 shadow-xl text-sm md:text-base"
    >
      ← Back
    </Link>
  </div>

      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-2xl">
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">
          {step === 1 && "Forgot Password"}
          {step === 2 && "Verify & Reset Password"}
        </h1>

        {step === 1 && (
          <form onSubmit={handleSendOTP}>
            <label className="text-lg font-semibold text-gray-700 block">
              Email:
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputStyle}
              placeholder="Enter your email"
            />
            <button type="submit" disabled={loading} className={buttonStyle}>
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyAndReset}>
            <div className="flex justify-between items-center">
              <label className="text-lg font-semibold text-gray-700 block">
                Enter OTP:
              </label>
              <button
                type="button"
                className="text-blue-600 text-sm"
                onClick={handleSendOTP}
              >
                Resend OTP
              </button>
            </div>
            <input
              type="text"
              inputMode="numeric"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))
              }
              className={inputStyle}
              placeholder="Enter 4-digit OTP"
            />

            <label className="text-lg font-semibold text-gray-700 block mt-4">
              New Password:
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className={inputStyle}
                placeholder="Enter new password"
              />
              <button
                type="button"
                className="absolute right-3 top-4 text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <label className="text-lg font-semibold text-gray-700 block mt-4">
              Confirm New Password:
            </label>
            <input
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={inputStyle}
              placeholder="Confirm new password"
            />

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 px-4 py-3 mt-6 text-base font-semibold bg-red-500 text-white rounded-2xl shadow-xl hover:scale-105 active:scale-100 transition-all duration-300"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 mt-6 text-base font-semibold bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white rounded-2xl shadow-xl hover:scale-105 active:scale-100 transition-all duration-300"
              >
                {loading ? "Processing..." : "Verify & Reset"}
              </button>
            </div>
          </form>
        )}

        {message && (
          <p className="mt-4 text-center text-red-600 font-medium">{message}</p>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
