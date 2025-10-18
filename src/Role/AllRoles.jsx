
// import React, { useState, useEffect } from "react";
// import Apis from "../Networking/apis";

// const RoleList = () => {
//     const [menus, setMenus] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [roleName, setRoleName] = useState("");
//     const [roleDescription, setRoleDescription] = useState("");

//     useEffect(() => {
//         Apis.allMenu()
//             .then((res) => {
//                 setMenus(res.data);
//                 setLoading(false);
//             })
//             .catch((err) => {
//                 console.error("Error fetching menus:", err);
//                 setLoading(false);
//             });
//     }, []);

//     const handleCheckboxChange = (menuIndex, submenuIndex, field) => {
//         setMenus((prevMenus) => {
//             return prevMenus.map((menu, i) => {
//                 if (i !== menuIndex) return menu;

//                 if (submenuIndex !== null) {
//                     const updatedSubmenus = menu.submenus.map((submenu, j) => {
//                         if (j !== submenuIndex) return submenu;

//                         const updatedSub = {
//                             ...submenu,
//                             [field]: !submenu[field],
//                         };

//                         if (field === "can_write" && updatedSub.can_write) {
//                             updatedSub.can_read = true;
//                         }

//                         return updatedSub;
//                     });

//                     return {
//                         ...menu,
//                         submenus: updatedSubmenus,
//                     };
//                 }

//                 const updatedMenu = {
//                     ...menu,
//                     [field]: !menu[field],
//                 };

//                 if (field === "can_write" && updatedMenu.can_write) {
//                     updatedMenu.can_read = true;
//                 }

//                 return updatedMenu;
//             });
//         });
//     };

//     const sanitizePermissions = (menus) => {
//         return menus.map((menu) => ({
//             menu_id: menu.menu_id,
//             menu_label: menu.label,
//             // menu_icon: menu.icon || "", // Fallback if icon is not present
//             can_read: menu.can_read || false,
//             can_write: menu.can_write || false,
//             submenus: menu.submenus?.map((submenu) => ({
//                 submenu_id: submenu.submenu_id,
//                 label: submenu.label,
//                 can_read: submenu.can_read || false,
//                 can_write: submenu.can_write || false
//             })) || []
//         }));
//     };

//     const handleSubmit = () => {
//         if (!roleName.trim()) {
//             alert("Please enter Role Name");
//             return;
//         }

//         const permissions = sanitizePermissions(menus);

//         const payload = {
//             role_name: roleName.trim(),
//             description: roleDescription.trim(),
//             permissions: permissions,
//         };

//         console.log("Payload being sent to backend:", payload);

//         Apis.createRole(payload)
//             .then((res) => {
//                 alert("Role created successfully!");
//                 console.log("Response:", res.data);
//             })
//             .catch((err) => {
//                 console.error("Error creating role:", err);
//                 const backendError = err?.response?.data?.error;
//                 if (backendError) {
//                     alert(`Error: ${backendError}`);
//                 } else {
//                     alert("Failed to create role. Please try again.");
//                 }
//             });
//     };

//     const anyPermissionSelected = menus.some(
//         (menu) =>
//             menu.can_read ||
//             menu.can_write ||
//             menu.submenus?.some((sub) => sub.can_read || sub.can_write)
//     );

//     if (loading) return <div className="p-4 text-gray-600">Loading menus...</div>;

//     return (
//         <div className="p-6 max-w-4xl mx-auto bg-white shadow rounded">
//             <h2 className="text-2xl font-bold mb-6">Create New Role</h2>

//             {/* Role Name */}
//             <div className="mb-4">
//                 <label className="block font-medium mb-1">Role Name</label>
//                 <input
//                     type="text"
//                     value={roleName}
//                     onChange={(e) => setRoleName(e.target.value)}
//                     className="border p-2 rounded w-full focus:outline-none focus:ring focus:border-blue-400"
//                 />
//             </div>

//             {/* Role Description */}
//             <div className="mb-6">
//                 <label className="block font-medium mb-1">Role Description</label>
//                 <textarea
//                     value={roleDescription}
//                     onChange={(e) => setRoleDescription(e.target.value)}
//                     className="border p-2 rounded w-full focus:outline-none focus:ring focus:border-blue-400"
//                     rows={3}
//                 ></textarea>
//             </div>

//             <div className="text-xl md:text-2xl p-2 text-center">All Menus</div>

//             {/* Menu Permissions */}
//             <div className="space-y-5">
//                 {menus.map((menu, menuIndex) => (
//                     <div key={menu.menu_id} className="border border-gray-200 rounded p-4">
//                         {/* Main Menu */}
//                         <div className="flex justify-between items-center">
//                             <div className="font-semibold text-gray-800">{menu.label}</div>
//                             <div className="flex items-center space-x-4">
//                                 <label className="flex items-center gap-2">
//                                     <input
//                                         type="checkbox"
//                                         checked={menu.can_read}
//                                         onChange={() =>
//                                             handleCheckboxChange(menuIndex, null, "can_read")
//                                         }
//                                     />
//                                     <span className="text-sm">Read</span>
//                                 </label>
//                                 <label className="flex items-center gap-2">
//                                     <input
//                                         type="checkbox"
//                                         checked={menu.can_write}
//                                         onChange={() =>
//                                             handleCheckboxChange(menuIndex, null, "can_write")
//                                         }
//                                     />
//                                     <span className="text-sm">Write</span>
//                                 </label>
//                             </div>
//                         </div>

//                         {/* Submenus */}
//                         {menu.submenus?.length > 0 && (
//                             <div className="mt-4 ml-4 pl-4 border-l border-gray-200 space-y-2">
//                                 {menu.submenus.map((submenu, subIndex) => (
//                                     <div
//                                         key={submenu.submenu_id}
//                                         className="flex justify-between items-center"
//                                     >
//                                         <div className="text-gray-700">{submenu.label}</div>
//                                         <div className="flex items-center space-x-4">
//                                             <label className="flex items-center gap-2">
//                                                 <input
//                                                     type="checkbox"
//                                                     checked={submenu.can_read}
//                                                     disabled={!menu.can_read && !menu.can_write}
//                                                     onChange={() =>
//                                                         handleCheckboxChange(
//                                                             menuIndex,
//                                                             subIndex,
//                                                             "can_read"
//                                                         )
//                                                     }
//                                                 />
//                                                 <span className="text-sm">Read</span>
//                                             </label>
//                                             <label className="flex items-center gap-2">
//                                                 <input
//                                                     type="checkbox"
//                                                     checked={submenu.can_write}
//                                                     disabled={!menu.can_read && !menu.can_write}
//                                                     onChange={() =>
//                                                         handleCheckboxChange(
//                                                             menuIndex,
//                                                             subIndex,
//                                                             "can_write"
//                                                         )
//                                                     }
//                                                 />
//                                                 <span className="text-sm">Write</span>
//                                             </label>
//                                         </div>
//                                     </div>
//                                 ))}
//                             </div>
//                         )}
//                     </div>
//                 ))}
//             </div>

//             {/* Submit Button */}
//             <button
//                 onClick={handleSubmit}
//                 disabled={!anyPermissionSelected}
//                 className={`mt-6 px-5 py-2 rounded shadow text-white ${
//                     anyPermissionSelected
//                         ? "bg-blue-600 hover:bg-blue-700"
//                         : "bg-gray-400 cursor-not-allowed"
//                 }`}
//             >
//                 Create Role
//             </button>
//         </div>
//     );
// };

// export default RoleList;


import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Apis from "../Networking/apis";
import { toast } from "react-toastify";

const RoleList = () => {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [roleName, setRoleName] = useState("");
  const [roleDescription, setRoleDescription] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    Apis.allMenu()
      .then((res) => {
        setMenus(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching menus:", err);
        setLoading(false);
      });
  }, []);

  const handleCheckboxChange = (menuIndex, submenuIndex, field) => {
    setMenus((prevMenus) =>
      prevMenus.map((menu, i) => {
        if (i !== menuIndex) return menu;

        if (submenuIndex !== null) {
          const updatedSubmenus = menu.submenus.map((submenu, j) => {
            if (j !== submenuIndex) return submenu;

            const updatedSub = {
              ...submenu,
              [field]: !submenu[field],
            };

            if (field === "can_write" && updatedSub.can_write) {
              updatedSub.can_read = true;
            }

            return updatedSub;
          });

          return {
            ...menu,
            submenus: updatedSubmenus,
          };
        }

        const updatedMenu = {
          ...menu,
          [field]: !menu[field],
        };

        if (field === "can_write" && updatedMenu.can_write) {
          updatedMenu.can_read = true;
        }

        return updatedMenu;
      })
    );
  };

  const sanitizePermissions = (menus) =>
    menus.map((menu) => ({
      menu_id: menu.menu_id,
      menu_label: menu.label,
      can_read: menu.can_read || false,
      can_write: menu.can_write || false,
      submenus:
        menu.submenus?.map((submenu) => ({
          submenu_id: submenu.submenu_id,
          label: submenu.label,
          can_read: submenu.can_read || false,
          can_write: submenu.can_write || false,
        })) || [],
    }));

  const handleSubmit = () => {
    if (!roleName.trim()) {
      toast("Please enter Role Name");
      return;
    }
 if (!roleDescription.trim()) {
    toast("Please enter Role Description");
    return;
  }
    const payload = {
      role_name: roleName.trim(),
      description: roleDescription.trim(),
      permissions: sanitizePermissions(menus),
    };

    Apis.createRole(payload)
      .then(() => {
        alert("Role created successfully!");
        navigate("/roleManagement");
      })
      .catch((err) => {
        const backendError = err?.response?.data?.error;
        alert(backendError || "Failed to create role. Please try again.");
      });
  };

  const anyPermissionSelected = menus.some(
    (menu) =>
      menu.can_read ||
      menu.can_write ||
      menu.submenus?.some((sub) => sub.can_read || sub.can_write)
  );

  if (loading)
    return (
      <div className="p-6 text-center text-indigo-600 text-lg">Loading menus...</div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-tr from-gray-100 via-white to-gray-200 p-6">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Create New Role
        </h2>

        {/* Role Name & Description */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
              placeholder="Enter role name"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role Description<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={roleDescription}
              onChange={(e) => setRoleDescription(e.target.value)}
              placeholder="description..."
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        {/* Menu Permissions */}
        <h3 className="text-xl text-center font-semibold text-gray-700 mb-4">Assign Permissions</h3>

        <div className="space-y-4">
          {menus.map((menu, menuIndex) => (
            <div
              key={menu.menu_id}
              className="border border-gray-200 bg-gray-50 rounded-md p-4"
            >
              {/* Parent Menu */}
              <div className="flex justify-between items-center">
                <div className="font-medium text-gray-800">{menu.label}</div>
                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={menu.can_read}
                      onChange={() =>
                        handleCheckboxChange(menuIndex, null, "can_read")
                      }
                    />
                    Read
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={menu.can_write}
                      onChange={() =>
                        handleCheckboxChange(menuIndex, null, "can_write")
                      }
                    />
                    Write
                  </label>
                </div>
              </div>

              {/* Submenus */}
              {menu.submenus?.length > 0 && (
                <div className="mt-3 ml-6 pl-4 border-l border-gray-300 space-y-2">
                  {menu.submenus.map((submenu, subIndex) => (
                    <div
                      key={submenu.submenu_id}
                      className="flex justify-between items-center"
                    >
                      <div className="text-sm text-gray-700">{submenu.label}</div>
                      <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            checked={submenu.can_read}
                            disabled={!menu.can_read && !menu.can_write}
                            onChange={() =>
                              handleCheckboxChange(menuIndex, subIndex, "can_read")
                            }
                          />
                          Read
                        </label>
                        <label className="flex items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            checked={submenu.can_write}
                            disabled={!menu.can_read && !menu.can_write}
                            onChange={() =>
                              handleCheckboxChange(menuIndex, subIndex, "can_write")
                            }
                          />
                          Write
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-8 flex justify-end space-x-4">
          <button
            onClick={() => navigate("/roleManagement")}
            className="px-6 py-2 rounded-md text-white bg-gray-500 hover:bg-gray-600 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={!anyPermissionSelected}
            className={`px-6 py-2 rounded-md text-white font-medium transition ${
              anyPermissionSelected
                ? "bg-gradient-to-r from-[#a855f7] to-[#1e40af] hover:opacity-90"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Create Role
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleList;
