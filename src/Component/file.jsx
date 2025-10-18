import React from "react";
import { FaSpinner } from "react-icons/fa";

const Pulse = ({ onClick, label, loading = false, disabled = false }) => {
  return (
    <div className="relative h-52 w-96 cursor-pointer">
      {/* Pulse layers */}
      <div className="pulse pulse-delay-1 absolute top-0 bottom-0 left-10 right-0 m-auto w-36 h-36 rounded-full grid place-items-center bg-sky-100 opacity-70 shadow-2xl" />
      <div className="pulse pulse-delay-2 absolute top-0 bottom-0 left-10 right-0 m-auto w-28 h-28 rounded-full grid place-items-center bg-blue-700 opacity-60 shadow-xl" />
      <div className="pulse pulse-delay-3 absolute top-0 bottom-0 left-10 right-0 m-auto w-20 h-20 rounded-full grid place-items-center bg-sky-400 opacity-50 shadow-lg" />
      <div className="pulse pulse-delay-4 absolute top-0 bottom-0 left-10 right-0 m-auto w-14 h-14 rounded-full grid place-items-center bg-white opacity-40 shadow-md" />

      {/* Center Button */}
      <button
        onClick={onClick}
        disabled={disabled}
        className={`absolute top-0 bottom-0 left-10 right-0 m-auto w-20 h-20 rounded-full grid place-items-center bg-white text-blue-700 text-sm font-bold shadow-lg border-2 border-purple-300 transition-opacity ${
          disabled ? "opacity-50 cursor-not-allowed" : "hover:opacity-80"
        }`}
      >
        {loading ? (
          <FaSpinner className="animate-spin" />
        ) : (
          label
        )}
      </button>
    </div>
  );
};

export default Pulse;
