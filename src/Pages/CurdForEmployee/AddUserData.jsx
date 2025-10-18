// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { IoMdClose } from "react-icons/io";
// import Apis from "../../Networking/apis";

// // Modal Component
// const Modal = ({ isOpen, message, onClose }) => {
//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/20">
//       <div className="bg-white rounded shadow-lg p-6 w-96 text-center">
//         <h3 className="text-xl font-semibold mb-4">{message}</h3>
//         <button
//           onClick={onClose}
//           className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//         >
//           Close
//         </button>
//       </div>
//     </div>
//   );
// };

// const AddUserData = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     mobile_number: "",
//     email_Id: "",
//     address: "",
//     role_type: "",
//     department: "",
//     blood_group: "",
//     amount: ""
//   //   date_of_birth: "",         
//   // joining_date: "" 
//   });

//   const [errors, setErrors] = useState({});
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [modalMessage, setModalMessage] = useState("");
//   const navigate = useNavigate();

//   const selectFields = {
//     role_type: ["Trainee", "Manager", "Employee", "Intern", "Non-IT"],
//     blood_group: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
//   };

//   // ✅ Allow full text input (including spaces), trimming only on submit
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     setErrors((prev) => ({ ...prev, [name]: "" }));
//   };

//   // ✅ Trim leading/trailing spaces during validation
//   // const validateForm = () => {
//   //   const newErrors = {};
//   //   const trimmedData = {};

//   //   Object.entries(formData).forEach(([key, value]) => {
//   //     const trimmedValue = value.trim();
//   //     trimmedData[key] = trimmedValue;

//   //     if (!trimmedValue) {
//   //       newErrors[key] = `${key.replace("_", " ")} is required`;
//   //     }
//   //   });

//   //   setFormData(trimmedData); // update state with trimmed values
//   //   setErrors(newErrors);

//   //   return Object.keys(newErrors).length === 0;
//   // };

//   const handleSubmit = (e) => {
//   e.preventDefault();

//   const newErrors = {};
//   const trimmedData = {};

//   Object.entries(formData).forEach(([key, value]) => {
//     const trimmedValue = value.trim();
//     trimmedData[key] = trimmedValue;

//     // Check for empty fields
//     if (!trimmedValue) {
//       newErrors[key] = `${key.replace("_", " ")} is required`;
//     }

//     // Name validation (only letters and spaces)
//     if (key === "name" && trimmedValue && !/^[A-Za-z\s]+$/.test(trimmedValue)) {
//       newErrors[key] = "Name must contain only letters";
//     }

//     // Email validation
//     if (
//       key === "email_Id" &&
//       trimmedValue &&
//       !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(trimmedValue)
//     ) {
//       newErrors[key] = "Invalid email format";
//     }
//   });

//   setErrors(newErrors);

//   if (Object.keys(newErrors).length > 0) return;

//   const token = localStorage.getItem("accessToken");

//   Apis.create(trimmedData)
//     .then(() => {
//       setModalMessage("Form Submitted Successfully");
//       setIsModalOpen(true);
//       setTimeout(() => navigate("/employeeData"), 2000);
//     })
//     .catch((error) => {
//       // console.error("Error adding employee:", error);
//       if (error.response) {
//         console.error("Backend error:", error.response.data);
//       }
//     });
// };


//   return (
//     <div className="flex justify-center items-center min-h-screen relative px-4 py-4">
//       <form
//         onSubmit={handleSubmit}
//         className="relative bg-white p-6 rounded-lg shadow-md w-full max-w-md md:max-w-lg space-y-4"
//       >
//         <button
//           type="button"
//           onClick={() => navigate(-1)}
//           className="absolute top-5 right-7 text-gray-500 hover:text-red-500"
//         >
//           <IoMdClose className="w-6 h-6" />
//         </button>

//         <h2 className="text-2xl font-bold text-center">Add New User</h2>

//         {Object.keys(formData).map((field) => (
//           <div key={field} className="space-y-1">
//             {selectFields[field] ? (
//               <select
//                 name={field}
//                 value={formData[field]}
//                 onChange={handleChange}
//                 className="w-full border-b border-purple-600 outline-none p-2"
//               >
//                 <option value="">Select {field.replace("_", " ")}</option>
//                 {selectFields[field].map((option) => (
//                   <option key={option} value={option}>
//                     {option}
//                   </option>
//                 ))}
//               </select>
//             ) : (
//               <input
//                 type="text"
//                 name={field}
//                 placeholder={field.replace("_", " ")}
//                 value={formData[field]}
//                 onChange={handleChange}
//                 className="w-full border-b border-purple-600 outline-none p-2"
//               />
//             )}
//             {errors[field] && (
//               <p className="text-red-500 text-sm">{errors[field]}</p>
//             )}

//           </div>
//         ))}

//         <button
//           type="submit"
//           className="w-full mb-8 md:mb-0 bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white py-2 rounded hover:bg-purple-700"
//         >
//           Submit
//         </button>
//       </form>

//       {/* Modal */}
//       <Modal
//         isOpen={isModalOpen}
//         message={modalMessage}
//         onClose={() => setIsModalOpen(false)}
//       />
//     </div>
//   );
// };

// export default AddUserData;


// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { IoMdClose } from "react-icons/io";
// import Apis from "../../Networking/apis";

// // Modal Component
// const Modal = ({ isOpen, message, onClose }) => {
//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/20">
//       <div className="bg-white rounded shadow-lg p-6 w-96 text-center">
//         <h3 className="text-xl font-semibold mb-4">{message}</h3>
//         <button
//           onClick={onClose}
//           className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//         >
//           Close
//         </button>
//       </div>
//     </div>
//   );
// };

// const AddUserData = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     mobile_number: "",
//     email_Id: "",
//     address: "",
//     role_type: "",
//     department: "",
//     blood_group: "",
//     amount: "",
//     date_of_birth: "",
//     joining_date: ""
//   });

//   const [errors, setErrors] = useState({});
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [modalMessage, setModalMessage] = useState("");
//   const [roleTypes, setRoleTypes] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     Apis.roleType()
//       .then((response) => {
//         setRoleTypes(response.data || []);
//       })
//       .catch((error) => {
//         console.error("Error fetching role types:", error);
//       });
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     // Only allow numbers for mobile_number
//     if (name === "mobile_number" && !/^\d*$/.test(value)) return;

//     setFormData((prev) => ({ ...prev, [name]: value }));
//     setErrors((prev) => ({ ...prev, [name]: "" }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const newErrors = {};
//     const trimmedData = {};

//     Object.entries(formData).forEach(([key, value]) => {
//       const trimmedValue = value.trim();
//       trimmedData[key] = trimmedValue;

//       if (!trimmedValue) {
//         newErrors[key] = `${key.replace("_", " ")} is required`;
//       }

//       if (key === "name" && trimmedValue && !/^[A-Za-z\s]+$/.test(trimmedValue)) {
//         newErrors[key] = "Name must contain only letters";
//       }

//       if (
//         key === "email_Id" &&
//         trimmedValue &&
//         !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(trimmedValue)
//       ) {
//         newErrors[key] = "Invalid email format";
//       }

//       if (
//         key === "mobile_number" &&
//         trimmedValue &&
//         !/^\d{10}$/.test(trimmedValue)
//       ) {
//         newErrors[key] = "Mobile number must be 10 digits";
//       }
//     });

//     setErrors(newErrors);
//     if (Object.keys(newErrors).length > 0) return;

//     Apis.create(trimmedData)
//       .then(() => {
//         setModalMessage("Form Submitted Successfully");
//         setIsModalOpen(true);
//         setTimeout(() => navigate("/employeeData"), 2000);
//       })
//       .catch((error) => {
//         if (error.response) {
//           console.error("Backend error:", error.response.data);
//         }
//       });
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen relative px-4 py-4">
//       <form
//         onSubmit={handleSubmit}
//         className="relative bg-white p-4 rounded-lg shadow-md w-full max-w-md md:max-w-lg space-y-4"
//       >
//         <button
//           type="button"
//           onClick={() => navigate(-1)}
//           className="absolute top-5 right-7 text-gray-500 hover:text-red-500"
//         >
//           <IoMdClose className="w-6 h-6" />
//         </button>

//         <h2 className="text-2xl font-bold text-center">Add New User</h2>

//         {/* Name */}
//         <div className="space-y-1">
//           <input
//             type="text"
//             name="name"
//             placeholder="Name"
//             value={formData.name}
//             onChange={handleChange}
//             className="w-full border-b border-purple-600 outline-none p-2"
//           />
//           {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
//         </div>

//         {/* Mobile Number */}
//         <div className="space-y-1">
//           <input
//             type="text"
//             name="mobile_number"
//             placeholder="Mobile Number"
//             value={formData.mobile_number}
//             onChange={handleChange}
//             maxLength="10"
//             className="w-full border-b border-purple-600 outline-none p-2"
//           />
//           {errors.mobile_number && (
//             <p className="text-red-500 text-sm">{errors.mobile_number}</p>
//           )}
//         </div>

//         {/* Email */}
//         <div className="space-y-1">
//           <input
//             type="text"
//             name="email_Id"
//             placeholder="Email ID"
//             value={formData.email_Id}
//             onChange={handleChange}
//             className="w-full border-b border-purple-600 outline-none p-2"
//           />
//           {errors.email_Id && (
//             <p className="text-red-500 text-sm">{errors.email_Id}</p>
//           )}
//         </div>

//         {/* Address */}
//         <div className="space-y-1">
//           <input
//             type="text"
//             name="address"
//             placeholder="Address"
//             value={formData.address}
//             onChange={handleChange}
//             className="w-full border-b border-purple-600 outline-none p-2"
//           />
//           {errors.address && (
//             <p className="text-red-500 text-sm">{errors.address}</p>
//           )}
//         </div>

//         {/* Role Type */}
//         <div className="space-y-1">
//           <select
//             name="role_type"
//             value={formData.role_type}
//             onChange={handleChange}
//             className="w-full border-b border-purple-600 outline-none p-2"
//           >
//             <option value="">Select Role Type</option>
//             {roleTypes.map((role) => (
//               <option key={role.role_id} value={role.role_type}>
//                 {role.role_type}
//               </option>
//             ))}
//           </select>
//           {errors.role_type && (
//             <p className="text-red-500 text-sm">{errors.role_type}</p>
//           )}
//         </div>

//         {/* Department */}
//         <div className="space-y-1">
//           <input
//             type="text"
//             name="department"
//             placeholder="Department"
//             value={formData.department}
//             onChange={handleChange}
//             className="w-full border-b border-purple-600 outline-none p-2"
//           />
//           {errors.department && (
//             <p className="text-red-500 text-sm">{errors.department}</p>
//           )}
//         </div>

//         {/* Blood Group */}
//         <div className="space-y-1">
//           <select
//             name="blood_group"
//             value={formData.blood_group}
//             onChange={handleChange}
//             className="w-full border-b border-purple-600 outline-none p-2"
//           >
//             <option value="">Select Blood Group</option>
//             {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((bg) => (
//               <option key={bg} value={bg}>
//                 {bg}
//               </option>
//             ))}
//           </select>
//           {errors.blood_group && (
//             <p className="text-red-500 text-sm">{errors.blood_group}</p>
//           )}
//         </div>

//         {/* Amount */}
//         <div className="space-y-1">
//           <input
//             type="text"
//             name="amount"
//             placeholder="Amount"
//             value={formData.amount}
//             onChange={handleChange}
//             className="w-full border-b border-purple-600 outline-none p-2"
//           />
//           {errors.amount && (
//             <p className="text-red-500 text-sm">{errors.amount}</p>
//           )}
//         </div>

//         {/* Date of Birth and Joining Date in one row */}
//         <div className="flex flex-col md:flex-row gap-4">
//           <div className="flex-1 space-y-1">
//             <label className="text-gray-600 text-sm">Date of Birth</label>
//             <input
//               type="date"
//               name="date_of_birth"
//               value={formData.date_of_birth}
//               onChange={handleChange}
//               className="w-full border-b border-purple-600 outline-none p-2"
//             />
//             {errors.date_of_birth && (
//               <p className="text-red-500 text-sm">{errors.date_of_birth}</p>
//             )}
//           </div>

//           <div className="flex-1 space-y-1">
//             <label className="text-gray-600 text-sm">Joining Date</label>
//             <input
//               type="date"
//               name="joining_date"
//               value={formData.joining_date}
//               onChange={handleChange}
//               className="w-full border-b border-purple-600 outline-none p-2"
//             />
//             {errors.joining_date && (
//               <p className="text-red-500 text-sm">{errors.joining_date}</p>
//             )}
//           </div>
//         </div>

//         {/* Submit Button */}
//         <button
//           type="submit"
//           className="w-full mb-8 md:mb-0 bg-gradient-to-r from-[#a855f7] to-[#1e40af] text-white py-2 rounded hover:bg-purple-700"
//         >
//           Submit
//         </button>
//       </form>

//       {/* Modal */}
//       <Modal
//         isOpen={isModalOpen}
//         message={modalMessage}
//         onClose={() => setIsModalOpen(false)}
//       />
//     </div>
//   );
// };

// export default AddUserData;


import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { IoMdClose } from "react-icons/io";
import Apis from "../../Networking/apis";

// Modal Component
const Modal = ({ isOpen, message, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-96 text-center">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">{message}</h3>
        <button
          onClick={onClose}
          className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:opacity-90"
        >
          Close
        </button>
      </div>
    </div>
  );
};

const AddUserData = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile_number: "",
    email_Id: "",
    address: "",
    role_type: "",
  department_Id: "",   
    blood_group: "",
    amount: "",
    date_of_birth: "",
    date_of_appointment: "",
    user_role_id: ""
  });

  const [errors, setErrors] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [roleTypes, setRoleTypes] = useState([]);
  const [allRoles, setAllRoles] = useState([]);
  const [departments, setDepartments] = useState([]);

  const navigate = useNavigate();

  // Fetch role types and roles
  useEffect(() => {
    Apis.roleType()
      .then((response) => setRoleTypes(response.data || []))
      .catch((error) => console.error("Error fetching role types:", error));

    Apis.allRoles()
      .then((response) => setAllRoles(response.data || []))
      .catch((error) => console.error("Error fetching all roles:", error));
    // Fetch departments
    Apis.department()
      .then((response) => setDepartments(response.data || []))
      .catch((error) => console.error("Error fetching departments:", error));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "mobile_number" && !/^\d*$/.test(value)) return; // only digits

    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    const trimmedData = {};

    Object.entries(formData).forEach(([key, value]) => {
      const trimmedValue = typeof value === "string" ? value.trim() : value;
      trimmedData[key] = trimmedValue;

      if (!trimmedValue) {
        newErrors[key] = `${key.replace("_", " ")} is required`;
      }

      if (key === "name" && trimmedValue && !/^[A-Za-z\s]+$/.test(trimmedValue)) {
        newErrors[key] = "Name must contain only letters";
      }

      if (
        key === "email_Id" &&
        trimmedValue &&
        !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(trimmedValue)
      ) {
        newErrors[key] = "Invalid email format";
      }

      if (key === "mobile_number" && trimmedValue && !/^\d{10}$/.test(trimmedValue)) {
        newErrors[key] = "Mobile number must be 10 digits";
      }
    });

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    Apis.create(trimmedData)
      .then(() => {
        setModalMessage("Form Submitted Successfully ✅");
        setIsModalOpen(true);
        setTimeout(() => navigate("/staffData"), 2000);
      })
      .catch((error) => {
        if (error.response?.data?.message) {
          setModalMessage(error.response.data.message);
          setIsModalOpen(true);
        } else {
          console.error("Backend error:", error);
        }
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-purple-100 via-white to-blue-100 px-4 py-6">
      <form
        onSubmit={handleSubmit}
        className="relative bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl space-y-6"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="absolute top-5 right-7 text-gray-400 hover:text-red-500"
        >
          <IoMdClose className="w-6 h-6" />
        </button>

        <h2 className="text-3xl font-bold text-center  bg-clip-text text-black">
          Add New User
        </h2>

        {/* Name */}
        <div>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border-b border-purple-600 outline-none p-2"
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
        </div>

        {/* Mobile + Email */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              name="mobile_number"
              placeholder="Mobile Number"
              value={formData.mobile_number}
              onChange={handleChange}
              maxLength="10"
              className="w-full border-b border-purple-600 outline-none p-2"
            />
            {errors.mobile_number && (
              <p className="text-red-500 text-sm">{errors.mobile_number}</p>
            )}
          </div>
          <div className="flex-1">
            <input
              type="text"
              name="email_Id"
              placeholder="Email Address"
              value={formData.email_Id}
              onChange={handleChange}
              className="w-full border-b border-purple-600 outline-none p-2"
            />
            {errors.email_Id && (
              <p className="text-red-500 text-sm">{errors.email_Id}</p>
            )}
          </div>
        </div>

        {/* Address */}
        <div>
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="w-full border-b border-purple-600 outline-none p-2"
          />
          {errors.address && (
            <p className="text-red-500 text-sm">{errors.address}</p>
          )}
        </div>

        {/* Role Type & User Role */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <select
              name="role_type"
              value={formData.role_type}
              onChange={handleChange}
              className="w-full border-b border-purple-600 outline-none p-2"
            >
              <option value="">Select Role Type</option>
              {roleTypes.map((role) => (
                <option key={role.role_id} value={role.role_type}>
                  {role.role_type}
                </option>
              ))}
            </select>
            {errors.role_type && (
              <p className="text-red-500 text-sm">{errors.role_type}</p>
            )}
          </div>
          <div className="flex-1">
            <select
              name="user_role_id"
              value={formData.user_role_id}
              onChange={handleChange}
              className="w-full border-b border-purple-600 outline-none p-2"
            >
              <option value="">Select User Role</option>
              {allRoles.map((role) => (
                <option key={role.user_role_id} value={role.user_role_id}>
                  {role.user_role_name}
                </option>
              ))}
            </select>
            {errors.user_role_id && (
              <p className="text-red-500 text-sm">{errors.user_role_id}</p>
            )}
          </div>
        </div>

        {/* Department + Blood Group */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <select
  name="department_Id"
  value={formData.department_Id}
              onChange={handleChange}
              className="w-full border-b border-purple-600 outline-none p-2"
            >
              <option value="">Select Department</option>
              {departments.map((dept) => (
                <option key={dept.department_id} value={dept.department_id}>
                  {dept.department_name}
                </option>
              ))}
            </select>
            {errors.department && (
              <p className="text-red-500 text-sm">{errors.department}</p>
            )}
          </div>

          <div className="flex-1">
            <select
              name="blood_group"
              value={formData.blood_group}
              onChange={handleChange}
              className="w-full border-b border-purple-600 outline-none p-2"
            >
              <option value="">Select Blood Group</option>
              {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
            {errors.blood_group && (
              <p className="text-red-500 text-sm">{errors.blood_group}</p>
            )}
          </div>
        </div>

        {/* Amount */}
        <div>
          <input
            type="text"
            name="amount"
            placeholder="Amount"
            value={formData.amount}
            onChange={handleChange}
            className="w-full border-b border-purple-600 outline-none p-2"
          />
          {errors.amount && (
            <p className="text-red-500 text-sm">{errors.amount}</p>
          )}
        </div>

        {/* Dates */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="text-gray-500 text-sm">Date of Birth</label>
            <input
              type="date"
              name="date_of_birth"
              value={formData.date_of_birth}
              onChange={handleChange}
              className="w-full border-b border-purple-600 outline-none p-2"
            />
            {errors.date_of_birth && (
              <p className="text-red-500 text-sm">{errors.date_of_birth}</p>
            )}
          </div>
          <div className="flex-1">
            <label className="text-gray-500 text-sm">Date of Appointment</label>
            <input
              type="date"
              name="date_of_appointment"
              value={formData.date_of_appointment}
              onChange={handleChange}
              className="w-full border-b border-purple-600 outline-none p-2"
            />
            {errors.date_of_appointment && (
              <p className="text-red-500 text-sm">{errors.date_of_appointment}</p>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold shadow-md hover:opacity-90 transition"
        >
          Submit
        </button>
      </form>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        message={modalMessage}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default AddUserData;
