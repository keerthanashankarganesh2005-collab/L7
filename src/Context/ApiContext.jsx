import React from 'react';
import { createContext, useContext, useState } from 'react';
import axiosInstance from '../Networking/Axiosconfig';

const ApiContext = createContext();

export const ApiProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [data, setData] = useState(null);

    // Generic API call function
    const apiCall = (method, url, payload = null, config = {}) => {
        setLoading(true);
        setError(null);
        
        let request;
        switch (method.toLowerCase()) {
            case 'get':
                request = axiosInstance.get(url, config);
                break;
            case 'post':
                request = axiosInstance.post(url, payload, config);
                break;
            case 'put':
                request = axiosInstance.put(url, payload, config);
                break;
            case 'delete':
                request = axiosInstance.delete(url, payload, config);
                break;
            default:
                setLoading(false);
                return Promise.reject(new Error(`Unsupported HTTP method: ${method}`));
        }

        return request
            .then(response => {
                setData(response.data);
                return response.data;
            })
            .catch(err => {
                const errorMessage = err.response?.data?.message || err.message || 'An error occurred';
                setError(errorMessage);
                throw err;
            })
            .finally(() => {
                setLoading(false);
            });
    };

    // Specific API methods
    const getEmployees = () => apiCall('get', '/employees');
    const getEmployeeById = (id) => apiCall('get', `/employees/${id}`);
    const createEmployee = (employeeData) => apiCall('post', '/employees', employeeData);
    const updateEmployee = (id, employeeData) => apiCall('put', `/employees/${id}`, employeeData);
    const deleteEmployee = (id) => apiCall('delete', `/employees/${id}`);

    // Clock in/out methods
    const clockIn = (employeeId) => apiCall('post', '/clockin', { employee_id: employeeId });
    const clockOut = (employeeId) => apiCall('post', '/clockout', { employee_id: employeeId });
    const getAttendanceHistory = (employeeId) => apiCall('get', `/attendance/${employeeId}`);

    const value = {
        loading,
        error,
        data,
        apiCall,
        // Employee methods
        getEmployees,
        getEmployeeById,
        createEmployee,
        updateEmployee,
        deleteEmployee,
        // Attendance methods
        clockIn,
        clockOut,
        getAttendanceHistory,
    };

    return (
        <ApiContext.Provider value={value}>
            {children}
        </ApiContext.Provider>
    );
};

export const useApi = () => {
    const context = useContext(ApiContext);
    if (!context) {
        throw new Error('useApi must be used within an ApiProvider');
    }
    return context;
}; 


// useApi.js
// import { useState } from 'react';
// import axiosInstance from '../Networking/Axiosconfig';

// const useApi = () => {
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(null);
//     const [data, setData] = useState(null);

//     // Generic API call function
//     const apiCall = (method, url, payload = null, config = {}) => {
//         setLoading(true);
//         setError(null);

//         let request;
//         switch (method.toLowerCase()) {
//             case 'get':
//                 request = axiosInstance.get(url, config);
//                 break;
//             case 'post':
//                 request = axiosInstance.post(url, payload, config);
//                 break;
//             case 'put':
//                 request = axiosInstance.put(url, payload, config);
//                 break;
//             case 'delete':
//                 request = axiosInstance.delete(url, config); // note: axios delete does not accept payload in 2nd param
//                 break;
//             default:
//                 setLoading(false);
//                 return Promise.reject(new Error(`Unsupported HTTP method: ${method}`));
//         }

//         return request
//             .then(response => {
//                 setData(response.data);
//                 return response.data;
//             })
//             .catch(err => {
//                 const errorMessage = err.response?.data?.message || err.message || 'An error occurred';
//                 setError(errorMessage);
//                 throw err;
//             })
//             .finally(() => {
//                 setLoading(false);
//             });
//     };

//     // Specific API methods
//     const getEmployees = () => apiCall('get', '/employees');
//     const getEmployeeById = (id) => apiCall('get', `/employees/${id}`);
//     const createEmployee = (employeeData) => apiCall('post', '/employees', employeeData);
//     const updateEmployee = (id, employeeData) => apiCall('put', `/employees/${id}`, employeeData);
//     const deleteEmployee = (id) => apiCall('delete', `/employees/${id}`);

//     // Clock in/out methods
//     const clockIn = (employeeId) => apiCall('post', '/clockin', { employee_id: employeeId });
//     const clockOut = (employeeId) => apiCall('post', '/clockout', { employee_id: employeeId });
//     const getAttendanceHistory = (employeeId) => apiCall('get', `/attendance/${employeeId}`);

//     return {
//         loading,
//         error,
//         data,
//         apiCall,
//         getEmployees,
//         getEmployeeById,
//         createEmployee,
//         updateEmployee,
//         deleteEmployee,
//         clockIn,
//         clockOut,
//         getAttendanceHistory,
//     };
// };

// export default useApi;
