
// import React, { useEffect, useState } from "react";
// import { useNavigate, useParams, useLocation } from "react-router-dom";
// import Apis from "../../Networking/apis";

// const EditUserForm = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     update_id: "",
//     name: "",
//     email_Id: "",
//     mobile_number: "",
//     address: "",
//     blood_group: "",
//     role_type: "",
//     department: "",
//     amount: 0,
//     status: ""
//   });

//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [roleType, setRoleType] = useState("");

//   const location = useLocation();
// const previousPage = location.state?.from || "/";

//   useEffect(() => {
//     const token = localStorage.getItem("accessToken");

//     const fetchData = () => {
//       Promise.all([
//         Apis.intern(),
//         Apis.trainees(),
//         Apis.employee(),
//         Apis.nonIT()
//       ])
//         .then(([internRes, traineeRes, employeeRes, nonITRes]) => {
//           const allUsers = [
//             ...internRes.data.map(user => ({ ...user, roleType: "intern" })),
//             ...traineeRes.data.map(user => ({ ...user, roleType: "trainee" })),
//             ...employeeRes.data.map(user => ({ ...user, roleType: "employee" })),
//             ...nonITRes.data.map(user => ({ ...user, roleType: "nonIT" }))
//           ];

//           const user = allUsers.find(
//             (item) => String(item.member_id || item.emp_Id || item.non_it_member_id) === String(id)
//           );

//           if (!user) throw new Error("User not found");

//           setRoleType(user.roleType);

//         setFormData({
//           update_id: user.member_id || user.emp_Id || user.non_it_member_id || "",
//           name: user.member_name || user.emp_name || user.full_name || "",
//           email_Id: user.member_email || user.emp_email || user.email || "",
//           mobile_number: user.member_MobileNo || user.emp_MobileNo || user.mobile_number || "",
//           address: user.member_Address || user.emp_Address || user.address || "",
//           blood_group: user.member_bloodgroup || user.emp_bloodgroup || user.blood_group || "",
//           role_type: user.member_role || user.emp_role || user.role_type || "",
//           department: user.member_department || user.emp_department || user.department || "",
//           amount: user.intern_fee || user.member_base_salary || user.emp_base_pay || user.base_pay || 0,
//           status: user.status || "Active"
//         });

//           setLoading(false);
//         })
//         .catch((err) => {
//           console.error("Fetch error:", err);
//           setError("Failed to fetch user data.");
//           setLoading(false);
//         });
//     };

//     fetchData();
//   }, [id]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleUpdate = () => {
//     const token = localStorage.getItem("accessToken");


//     Apis.update
//       ( formData )
//       .then(() => navigate(-1))
//       .catch((err) => {
//         // console.error("Update error:", err);
//         setError("Update failed.");
//       });
//   };

//   if (loading) return <p className="text-center mt-10 ">Loading user data...</p>;

//   return (
//     <div className="max-w-3xl mx-auto mt-10 bg-white p-6 rounded shadow-md mb-8">
//       <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
//         Edit {roleType.charAt(0).toUpperCase() + roleType.slice(1)} Details
//       </h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         {[
//           { label: "Name", name: "name" },
//           { label: "Email", name: "email_Id" },
//           { label: "Mobile Number", name: "mobile_number" },
//           { label: "Address", name: "address" },
//           { label: "Blood Group", name: "blood_group" },
//           { label: "Role Type", name: "role_type" },
//           { label: "Department", name: "department" },
//           { label: "Amount", name: "amount", type: "number" },
//           { label: "Status", name: "status" },
//         ].map(({ label, name, type = "text" }) => (
//           <div key={name}>
//             <label className="block text-sm font-medium text-gray-700">
//               {label}
//             </label>
//             <input
//               type={type}
//               name={name}
//               value={formData[name]}
//               onChange={handleChange}
//               className="mt-1 block w-full px-4 py-2 border-b border-purple-300 outline-none "
//             />
//           </div>
//         ))}
//       </div>

//       {error && <p className="text-red-600 mt-4 text-center">{error}</p>}

//       <div className="flex justify-end mt-6 gap-x-3">
//         <button
//           onClick={() => navigate(-1)}
//           className="px-6 py-2 bg-gray-500 text-white rounded-full hover:bg-gray-600"
//         >
//           Cancel
//         </button>
//         <button
//           onClick={handleUpdate}
//           className="px-6 py-2  text-white rounded-full bg-gradient-to-r from-[#a855f7] to-[#1e40af]"
//         >
//           Update
//         </button>
//       </div>
//     </div>
//   );
// };

// export default EditUserForm;

import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import Apis from "../../Networking/apis";

const EditUserForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const previousPage = location.state?.from || "/";

  const [formData, setFormData] = useState({
    update_id: "",
    name: "",
    email_Id: "",
    mobile_number: "",
    address: "",
    blood_group: "",
    role_type: "",
    department_id: null, // ✅ use department_id consistently
    amount: 0,
    date_of_birth: "",
    date_of_appointment: "",
    user_role_id: null,
    status: "Active",
  });

  const [departments, setDepartments] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [roleType, setRoleType] = useState("");
  const [changeRole, setChangeRole] = useState(false);
  const [roleTypes, setRoleTypes] = useState([]);
  const [userRoles, setUserRoles] = useState([]);

  // Format date as YYYY-MM-DD
  const formatInputDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    if (isNaN(date)) return "";
    return date.toISOString().split("T")[0];
  };

  useEffect(() => {
    const fetchData = () => {
      Promise.all([
        Apis.intern(),
        Apis.trainees(),
        Apis.employee(),
        Apis.department(),
        Apis.roleType(),
        Apis.allRoles(),
      ])
        .then(([internRes, traineeRes, employeeRes, depRes, roleTypeRes, userRoleRes]) => {
          const allUsers = [
            ...internRes.data.map((user) => ({ ...user, roleType: "intern" })),
            ...traineeRes.data.map((user) => ({ ...user, roleType: "trainee" })),
            ...employeeRes.data.map((user) => ({ ...user, roleType: "employee" })),
          ];

          const user = allUsers.find(
            (item) =>
              String(item.member_id || item.emp_Id) === String(id)
          );
          if (!user) throw new Error("User not found");

          setRoleType(user.roleType);

          setFormData({
            update_id: user.member_id || user.emp_Id || "",
            name: user.member_name || user.emp_name || "",
            email_Id: user.member_email || user.emp_email || "",
            mobile_number: user.member_MobileNo || user.emp_MobileNo || "",
            address: user.member_Address || user.emp_Address || "",
            blood_group: user.member_bloodgroup || user.emp_bloodgroup || "",
            role_type: user.member_role || user.emp_role || "",
            department_id: user.department_Id || user.department_id || null, // ✅ fixed
            amount:
              user.intern_fee ||
              user.member_base_salary ||
              user.emp_base_pay ||
              0,
            date_of_birth: formatInputDate(user.date_of_birth),
            date_of_appointment: formatInputDate(user.date_of_appointment),
            user_role_id: user.user_role_id || null,
            status: user.member_Status || user.emp_Status || "Active",
          });

          setDepartments(depRes.data || []);
          setRoleTypes(roleTypeRes.data || []);
          setUserRoles(userRoleRes.data || []);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Fetch error:", err);
          setError("Failed to fetch user data.");
          setLoading(false);
        });
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "department_id" || name === "user_role_id"
          ? value === "" ? null : Number(value)
          : value,
    }));
  };

  const handleUpdate = () => {
    let payload = { ...formData };

    // Only reset id if you’re actually creating a new record
    if (changeRole) {
      payload.update_id = formData.update_id; // ✅ keep update_id for updates
    }

    Apis.update(payload)
      .then(() => navigate(previousPage))
      .catch((err) => {
        console.error("Update error:", err);
        setError("Update failed.");
      });
  };

  if (loading) return <p className="text-center mt-10">Loading user data...</p>;

  return (
    <div className="max-w-4xl mx-auto mt-12 p-8 bg-white rounded-3xl shadow-xl border border-gray-200">
      <h2 className="text-3xl font-semibold text-center text-indigo-700 mb-8">
        Edit {roleType.charAt(0).toUpperCase() + roleType.slice(1)} Profile
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Text Fields */}
        {[
          { label: "Full Name", name: "name" },
          { label: "Email Address", name: "email_Id", type: "email" },
          { label: "Mobile Number", name: "mobile_number", type: "tel" },
          { label: "Address", name: "address" },
          { label: "Blood Group", name: "blood_group" },
          { label: "Amount", name: "amount", type: "number" },
          { label: "Date of Birth", name: "date_of_birth", type: "date" },
          { label: "Date of Appointment", name: "date_of_appointment", type: "date" },
          { label: "Status", name: "status" },
        ].map(({ label, name, type = "text" }) => (
          <div key={name}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {label}
            </label>
            <input
              type={type}
              name={name}
              value={formData[name] || ""}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-xl border-b border-gray-300 focus:ring-2 focus:ring-purple-500 focus:outline-none transition"
            />
          </div>
        ))}

        {/* Department Dropdown */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Department
          </label>
          <select
            name="department_id"
            value={formData.department_id ?? ""}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          >
            <option value="">Select Department</option>
            {departments.map((dep) => (
              <option key={dep.department_id} value={dep.department_id}>
                {dep.department_name}
              </option>
            ))}
          </select>
        </div>

        {/* Role Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Role Type
          </label>
          {!changeRole ? (
            <input
              type="text"
              value={formData.role_type}
              disabled
              className="w-full px-4 py-2 rounded-xl bg-gray-100 border border-gray-200 text-gray-600"
            />
          ) : (
            <select
              name="role_type"
              value={formData.role_type}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              <option value="">Select Role Type</option>
              {roleTypes.map((role) => (
                <option key={role.role_id} value={role.role_type}>
                  {role.role_type}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Routing Access */}
        {changeRole && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Routing Access
            </label>
            <select
              name="user_role_id"
              value={formData.user_role_id ?? ""}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              <option value="">Select Routing Access</option>
              {userRoles.map((role) => (
                <option key={role.user_role_id} value={role.user_role_id}>
                  {role.user_role_name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Change Role Toggle */}
      <div className="mt-6 flex items-center space-x-3">
        <input
          type="checkbox"
          checked={changeRole}
          onChange={(e) => setChangeRole(e.target.checked)}
          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
        />
        <label className="text-sm text-gray-700 font-medium">
          Change Role Type
        </label>
      </div>

      {/* Error */}
      {error && (
        <p className="text-red-500 text-sm mt-4 text-center">{error}</p>
      )}

      {/* Buttons */}
      <div className="flex justify-end mt-8 space-x-4">
        <button
          onClick={() => navigate(previousPage)}
          className="px-5 py-2 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
        >
          Cancel
        </button>
        <button
          onClick={handleUpdate}
          className="px-6 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:opacity-90 transition"
        >
          Update
        </button>
      </div>
    </div>
  );
};

export default EditUserForm;
