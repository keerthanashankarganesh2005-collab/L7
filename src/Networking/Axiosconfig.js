import axios from "axios";
import { getCookie, setCookie, deleteCookie } from "../Utils/Cookies";

const axiosInstance = axios.create({
  // baseURL: "http://52.55.75.87:3500",  // Set base URL
  //  baseURL: "http://52.55.75.87:3300/apiportal",  // Set base URL

  baseURL:'https://portal.l7softtech.com/apiportal',
  headers: {
    "Content-Type": "application/json",
  },
});



const logoutUser = () => {
  deleteCookie("accessToken");  // Fixed token key
  if (window.location.pathname !== "/") {
    window.location.href = "/";  // Redirect to login
  }
};

// Request interceptor to add the access token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getCookie("accessToken");  // Ensure accessToken is used
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for handling token expiration
axiosInstance.interceptors.response.use(
  (response) => {
    if (response.data.token) {
      const { token, role, expiresIn } = response.data;

      setCookie("accessToken", response.data.token, response.data.expiresIn / 86400); 
      setCookie("accessToken", token, expiresIn / 86400);
      setCookie("role", role, expiresIn / 86400);
      localStorage.setItem("accessToken", token);
    }
    return response;
  },
  async (error) => {
    if (!error.response) {
      console.error("Network error or server is unreachable");
      return Promise.reject(error);
    }

    if (error.response.status === 401) {
      logoutUser();  // Handle unauthorized error
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
