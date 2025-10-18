import React from "react";
import { ClipLoader } from "react-spinners";

const LoadingSpinner = ({ loading = true, size = 50, color = "#6366f1" }) => {
  return (
    <div className="flex justify-center items-center h-full min-h-[200px]">
      <ClipLoader loading={loading} size={size} color={color} />
    </div>
  );
};

export default LoadingSpinner;
