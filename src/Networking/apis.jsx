import axios from "axios";
import axiosInstance from "./Axiosconfig";

const Apis = {
  login: (data) => axiosInstance.post('/login', data),
  register: (data) => axiosInstance.post('/register', data),
  userinfo: () => axiosInstance.get('/user-info'),
  clocking: (data) => axiosInstance.post('/clocking', data),
  allClockingHistory: (data) => axiosInstance.post('/allClockingByUser', data),
  leave_request: (data) => axiosInstance.post('/leave-request', data),
  leave_request_all: (data) => axiosInstance.post('/leave-request/all', data),
  reset_password: (data) => axiosInstance.post('/reset-password', data),

  // User task update 
  projectList: () => axiosInstance.get('/project/list'),
  taskCreate: (payload) => axiosInstance.post('/task/create', payload),
  taskUpdate: (payload) => axiosInstance.put('/task/update', payload),
  taskDelete: (payload) => axiosInstance.post('/task/delete', payload),
  allTask: () => axiosInstance.get('/get-all-tasks'),
  taskStatus: () => axiosInstance.get('/get-task-status'),




  // Admin
  employee: (params) => axiosInstance.get('/admin/employee', { params }),
  trainees: (params) => axiosInstance.get('/admin/trainees', { params }),
  intern: (params) => axiosInstance.get('/admin/intern', { params }),
  nonIT: (params) => axiosInstance.get('/admin/nonIT', { params }),
  roleType: () => axiosInstance.get('/admin/roleType'),
  create: (data) => axiosInstance.post('/admin/create', data),
  update: (data) => axiosInstance.put('/admin/update', data),
  delete: (data) => axiosInstance.post('/admin/delete', data),
  department: () => axiosInstance.get('/admin/department'),
  workMode: (payload) => axiosInstance.get('/admin/workModels', payload),
  updateWorkMode: (payload) => axiosInstance.put('/admin/update-workModels', payload),
  // clocking 
  allClocking: () => axiosInstance.get('/admin/allClocking'),
  clockingFilter: () => axiosInstance.get('/admin/clocking/filter'),
  statusCode: () => axiosInstance.get('/admin/clocking/status-list'),
  clockingVerification: (payload) => axiosInstance.post('/admin/clocking/verfication', payload),
  clockingRecord: (params) => axiosInstance.get('/admin/clocking/records', { params }),
  allClockingDetails: (params) => axiosInstance.get("/admin/allClocking/details", { params }),
  // leave data 
  admin_leave_request_all: (params) => axiosInstance.get('/admin/leave-request/details', { params }),

  // Project 
  createProject: (payload) => axiosInstance.post('/admin/project', payload),
  updateProject: (payload) => axiosInstance.put('/admin/project/update', payload),
  deleteProject: (payload) => axiosInstance.post('/admin/project/delete', payload),
  projectType: () => axiosInstance.get('/admin/project/type'),
  projectAll: () => axiosInstance.get('/admin/project/All'),
  adminAllTask: (params) => axiosInstance.get('/admin/get-all-tasks', { params }),

  //dashboard
  dashboard: () => axiosInstance.get('/admin/dashboard/count'),



  // role management
  allRoles: () => axiosInstance.get('/roles/all-roles'),
  allMenu: () => axiosInstance.get('/roles/all-menu'),
  createRole: (payload) => axiosInstance.post('/roles/create-role', payload),
  userMenu: () => axiosInstance.get('/roles/get-user-menus'),
  menuUpdate: (params) => axiosInstance.get('/roles/get-all-menu-update', { params }),
  updateRole: (payload) => axiosInstance.put('/roles/update-role', payload),
  roleDelete: (id) => axiosInstance.delete('/roles/delete-role', {
    data: { roleId: id },
  }),

};


export default Apis;
