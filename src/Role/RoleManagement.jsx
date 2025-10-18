
// import React, { useEffect, useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { toast } from "react-toastify";
// import Apis from "../Networking/apis";
// import { FaEdit, FaTrashAlt } from "react-icons/fa";

// const RoleManagement = () => {
//   const [roles, setRoles] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [confirmDeleteId, setConfirmDeleteId] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     Apis.allRoles()
//       .then((res) => {
//         setRoles(res.data);
//       })
//       .catch((err) => {
//         console.error("Error fetching roles:", err);
//         toast.error(err.response?.data?.error || "Failed to load roles.");
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   }, []);

//   const handleDelete = (id) => {
//     Apis.roleDelete(id)
//       .then((res) => {
//         toast.success(res.data.message || "Role deleted successfully.");
//         setRoles((prev) => prev.filter((r) => r.user_role_id !== id));
//       })
//       .catch((err) => {
//         console.error("Delete failed:", err);
//         toast.error(err.response?.data?.error || "Failed to delete role.");
//       });
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-tr from-gray-100 via-white to-gray-200 px-4 py-10">
//       <div className="max-w-5xl mx-auto">
//         {/* Header */}
//         <div className="flex justify-between items-center mb-8">
//           <h2 className="text-3xl font-bold text-gray-800">Role-Based Access</h2>
//           <button
//             onClick={() => navigate("/roleList")}
//             className="bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white px-5 py-2 rounded-md shadow hover:opacity-90 transition"
//           >
//             + Add Role
//           </button>
//         </div>

//         {/* Loading */}
//         {loading ? (
//           <div className="text-center text-indigo-600 text-lg py-8 animate-pulse">
//             Loading roles...
//           </div>
//         ) : roles.length ? (
//           <div className="space-y-3">
//             {roles.map((role, idx) => (
//               <div
//                 key={role.user_role_id}
//                 className="bg-white rounded-md shadow-sm p-3 flex flex-col md:flex-row md:items-center justify-between hover:shadow-md transition-all"
//               >
//                 {/* Role Info */}
//                 <div className="mb-2 md:mb-0">
//                   <p className="font-medium text-gray-800">
//                     #{idx + 1} - {role.user_role_name}
//                   </p>
//                   <p className="text-gray-500 text-sm">{role.description}</p>
//                 </div>

//                 {/* Actions */}
//                 <div className="flex space-x-4 items-center">
//                   <Link
//                     to={`/edit-role/${role.user_role_id}`}
//                     title="Edit Role"
//                     className="text-yellow-500 hover:text-yellow-600"
//                   >
//                     <FaEdit className="w-5 h-5" />
//                   </Link>

//                   <button
//                     onClick={() => setConfirmDeleteId(role.user_role_id)}
//                     className="text-red-500 hover:text-red-600"
//                     title="Delete Role"
//                   >
//                     <FaTrashAlt className="w-5 h-5" />
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p className="text-center text-gray-500 italic mt-10">No roles found.</p>
//         )}

//         {/* Confirmation Modal */}
//         {confirmDeleteId !== null && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//             <div className="bg-white rounded-md p-6 w-96 shadow-lg">
//               <h3 className="text-lg font-semibold text-gray-800 mb-3">Delete Role</h3>
//               <p className="text-gray-600 mb-6">
//                 Are you sure you want to delete this role? This action cannot be undone.
//               </p>
//               <div className="flex justify-end space-x-3">
//                 <button
//                   onClick={() => setConfirmDeleteId(null)}
//                   className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={() => {
//                     handleDelete(confirmDeleteId);
//                     setConfirmDeleteId(null);
//                   }}
//                   className="px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded"
//                 >
//                   Confirm
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default RoleManagement;


import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast ,ToastContainer} from "react-toastify";
import Apis from "../Networking/apis";
import { FaEdit, FaTrashAlt } from "react-icons/fa";

const RoleManagement = () => {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    Apis.allRoles()
      .then((res) => {
        setRoles(res.data);
      })
      .catch((err) => {
        console.error("Error fetching roles:", err);
        toast.error(err.response?.data?.error || "Failed to load roles.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleDelete = (id) => {
    Apis.roleDelete(id)
      .then((res) => {
        toast.success(res.data.message || "Role deleted successfully.");
        setRoles((prev) => prev.filter((r) => r.user_role_id !== id));
      })
      .catch((err) => {
        console.error("Delete failed:", err);
        toast.error(err.response?.data?.error || "Failed to delete role.");
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-gray-100 via-white to-gray-200 px-4 py-10">
   <ToastContainer/>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
<div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 mb-8">
  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center md:text-left">
    Role-Based Access
  </h2>
  <button
    onClick={() => navigate("/roleList")}
    className="w-full md:w-auto bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white px-5 py-2 rounded-md shadow hover:opacity-90 transition text-sm md:text-base"
  >
    + Add Role
  </button>
</div>


        {/* Loading */}
        {loading ? (
          <div className="text-center text-indigo-600 text-lg py-8 animate-pulse">
            Loading roles...
          </div>
        ) : roles.length ? (
          <div className="space-y-3">
            {roles.map((role, idx) => (
              <div
                key={role.user_role_id}
                className="bg-white rounded-md shadow-sm p-3 flex flex-col md:flex-row md:items-center justify-between hover:shadow-md transition-all"
              >
                {/* Role Info */}
                <div className="mb-2 md:mb-0">
                  <p className="font-medium text-gray-800">
                    #{idx + 1} - {role.user_role_name}
                  </p>
                  <p className="text-gray-500 text-sm">{role.description}</p>
                </div>

                {/* Actions */}
                <div className="flex space-x-4 items-center">
                  <Link
                    to={`/edit-role/${role.user_role_id}`}
                    title="Edit Role"
                    className="text-yellow-500 hover:text-yellow-600"
                  >
                    <FaEdit className="w-5 h-5" />
                  </Link>

                  <button
                    onClick={() => setConfirmDeleteId(role.user_role_id)}
                    className="text-red-500 hover:text-red-600"
                    title="Delete Role"
                  >
                    <FaTrashAlt className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 italic mt-10">No roles found.</p>
        )}

        {/* Confirmation Modal */}
        {confirmDeleteId !== null && (
          <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-md p-6 w-96 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Delete Role</h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete this role? This action cannot be undone.
              </p>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setConfirmDeleteId(null)}
                  className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    handleDelete(confirmDeleteId);
                    setConfirmDeleteId(null);
                  }}
                  className="px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RoleManagement;
