
import React, { useState } from "react";
import Apis from "../../Networking/apis";
import { RiDeleteBin6Line } from "react-icons/ri";

const DeleteUser = ({ id, roleType, onDeleteSuccess }) => {
  const [isModalOpen, setIsModalOpen] = useState(false); 

  
  const handleConfirmDelete = () => {
    const token = localStorage.getItem("accessToken");

    const payload = {
      delect_id: id,
      role_type: roleType,
    };

  
    Apis.delete(payload)
      .then(() => {
        onDeleteSuccess(id, roleType); 
      })
      .catch((error) => {
        console.error("Error deleting user:", error.response?.data || error.message);
      })
      .finally(() => {
        setIsModalOpen(false); 
      });
  };

  // Modal for delete confirmation
  const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel }) => {
    if (!isOpen) return null; // Do not render if modal is closed

    return (
      <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/10 ">
        <div className="bg-white rounded shadow-lg p-6 w-96">
          <h2 className="text-lg font-semibold mb-4">{title}</h2>
          <p className="mb-6">{message}</p>
          <div className="flex justify-end space-x-4">
            <button
              onClick={onCancel}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Delete Button */}
      <button
        onClick={() => setIsModalOpen(true)} // Open modal when clicked
        className="px-1 py-1 rounded"
        title="Delete"
      >
        <RiDeleteBin6Line  className="text-red-600"/>
      </button>

      {/* Modal */}
      <ConfirmModal
        isOpen={isModalOpen} // Pass modal visibility state
        title="Delete Confirmation"
        message="Are you sure you want to delete this user?"
        onConfirm={handleConfirmDelete} // Pass confirmation handler
        onCancel={() => setIsModalOpen(false)} // Close modal on cancel
      />
    </>
  );
};

export default DeleteUser;

