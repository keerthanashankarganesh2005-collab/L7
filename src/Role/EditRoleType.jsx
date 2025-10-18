import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Apis from "../Networking/apis";
import { toast } from "react-toastify";

const EditRole = () => {
  const { id: roleId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [roleInfo, setRoleInfo] = useState({ role_name: "", description: "" });
  const [menus, setMenus] = useState([]);

  useEffect(() => {
    Promise.all([Apis.allRoles(), Apis.menuUpdate({ roleId })])
      .then(([roleRes, menuRes]) => {
        const role = roleRes.data.find(
          (r) => String(r.user_role_id) === String(roleId)
        );

        if (!role) throw new Error("Role not found.");

        setRoleInfo({
          role_name: role.user_role_name || "",
          description: role.description || ""
        });

        setMenus(menuRes.data || []);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch role data.");
        toast.error(err.response?.data?.error || "Error loading role or menus.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [roleId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setRoleInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handlePermissionChange = (menuIdx, field, value, submenuIdx) => {
    setMenus((prevMenus) =>
      prevMenus.map((menu, idx) => {
        if (idx !== menuIdx) return menu;

        if (submenuIdx != null) {
          return {
            ...menu,
            submenus: menu.submenus.map((sub, sIdx) => {
              if (sIdx !== submenuIdx) return sub;

              const updated = { ...sub, [field]: value };
              if (field === "can_write" && value) updated.can_read = true;

              return updated;
            }),
          };
        } else {
          const updated = { ...menu, [field]: value };
          if (field === "can_write" && value) updated.can_read = true;

          return updated;
        }
      })
    );
  };

  const handleSubmit = () => {
    const payload = {
      roleId: Number(roleId),
      role_name: roleInfo.role_name,
      description: roleInfo.description,
      permissions: menus
    };

    Apis.updateRole(payload).then(() => {
      toast.success("Role updated successfully.");
      setTimeout(() => {
        navigate("/roleManagement");
      }, 1500);
    });
  };

  if (loading) return <div className="text-center mt-10 text-indigo-600">Loading...</div>;
  if (error) return <div className="text-center mt-10 text-red-600">{error}</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 sm:px-6 lg:px-8 bg-white rounded shadow-md">
      <h1 className="text-3xl font-bold mb-10 text-center text-indigo-700">Update Role</h1>

      {/* Role Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Role Name</label>
          <input
            type="text"
            name="role_name"
            value={roleInfo.role_name}
            onChange={handleInputChange}
            className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Enter role name"
          />
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Description</label>
          <input
            type="text"
            name="description"
            value={roleInfo.description}
            onChange={handleInputChange}
            className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Enter role description"
          />
        </div>
      </div>

      {/* Permissions */}
      <div className="space-y-6">
        {menus.map((menu, mIdx) => {
          const isParentChecked = menu.can_read || menu.can_write;

          return (
            <div key={menu.menu_id} className="border rounded-lg p-4 bg-gray-50">
              <h3 className="font-semibold text-lg text-indigo-600 mb-4">{menu.menu_label}</h3>

              <div className="flex items-center space-x-6 mb-4">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={menu.can_read}
                    onChange={(e) =>
                      handlePermissionChange(mIdx, "can_read", e.target.checked)
                    }
                  />
                  <span className="text-gray-700">Read</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={menu.can_write}
                    onChange={(e) =>
                      handlePermissionChange(mIdx, "can_write", e.target.checked)
                    }
                  />
                  <span className="text-gray-700">Write</span>
                </label>
              </div>

              {/* Submenus */}
              {menu.submenus?.length > 0 && (
                <div className="ml-4 space-y-3">
                  {menu.submenus.map((sub, sIdx) => (
                    <div
                      key={sub.submenu_id}
                      className="flex items-center justify-between bg-white p-2 rounded border"
                    >
                      <span className="text-sm font-medium text-gray-700">
                        {sub.label}
                      </span>
                      <div className="flex space-x-6">
                        <label className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={sub.can_read}
                            disabled={!isParentChecked}
                            onChange={(e) =>
                              handlePermissionChange(mIdx, "can_read", e.target.checked, sIdx)
                            }
                          />
                          <span className={!isParentChecked ? "text-gray-400" : "text-gray-700"}>
                            Read
                          </span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={sub.can_write}
                            disabled={!isParentChecked}
                            onChange={(e) =>
                              handlePermissionChange(mIdx, "can_write", e.target.checked, sIdx)
                            }
                          />
                          <span className={!isParentChecked ? "text-gray-400" : "text-gray-700"}>
                            Write
                          </span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row justify-end mt-10 space-y-4 sm:space-y-0 sm:space-x-4">
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default EditRole;
