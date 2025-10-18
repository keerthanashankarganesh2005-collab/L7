// src/context/AuthContext.js
import React from "react";
import { createContext, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { setCookie } from "../Utils/Cookies";
import axiosInstance from "../Networking/Axiosconfig";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const navigate = useNavigate();

    const login = (email, password) => {
        setIsLoading(true);
        setErrorMessage("");

        if (!email || !password) {
            setErrorMessage("Email and password are required.");
            setIsLoading(false);
            return;
        }

        axiosInstance
            .post("/login", { email, password })
            .then((response) => {
                const { token, role, user_ref_id, user_name } = response?.data?.data || {};
                const message = response?.data?.message;

                if (!token || !role || message !== "Login successful") {
                    throw new Error("Login failed. Please check your credentials.");
                }

                setCookie("accessToken", token);
                setUser({ email, role, user_ref_id, user_name });

                if (role === "Manager") {
                    navigate("/adminDashboard");
                } else if (["IT", "Intern", "Trainee"].includes(role)) {
                    navigate("/clockin");
                } else {
                    throw new Error("Unauthorized role.");
                }
            })

            .catch((err) => {
                console.error("Login error:", err);
                setErrorMessage(err.response?.data?.message || err.message || "Login failed.");
            })
            .finally(() => {
                setIsLoading(false);
            });
    };

    return (
        <AuthContext.Provider value={{ user, login, isLoading, errorMessage }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);


// src/hooks/useAuth.js
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { setCookie } from "../Utils/Cookies";
// import axiosInstance from "../Networking/Axiosconfig";

// const useAuth = () => {
//     const [user, setUser] = useState(null);
//     const [isLoading, setIsLoading] = useState(false);
//     const [errorMessage, setErrorMessage] = useState("");
//     const navigate = useNavigate();

//     const login = (email, password) => {
//         setIsLoading(true);
//         setErrorMessage("");

//         if (!email || !password) {
//             setErrorMessage("Email and password are required.");
//             setIsLoading(false);
//             return;
//         }

//         axiosInstance
//             .post("/login", { email, password })
//             .then((response) => {
//                 const { token, role, user_ref_id, user_name } = response?.data?.data || {};
//                 const message = response?.data?.message;

//                 if (!token || !role || message !== "Login successful") {
//                     throw new Error("Login failed. Please check your credentials.");
//                 }

//                 setCookie("accessToken", token);
//                 setUser({ email, role, user_ref_id, user_name });

//                 if (role === "Manager") {
//                     navigate("/adminDashboard");
//                 } else if (["Employee", "Intern", "Trainee"].includes(role)) {
//                     navigate("/clockin");
//                 } else {
//                     throw new Error("Unauthorized role.");
//                 }
//             })
//             .catch((err) => {
//                 console.error("Login error:", err);
//                 setErrorMessage(err.response?.data?.message || err.message || "Login failed.");
//             })
//             .finally(() => {
//                 setIsLoading(false);
//             });
//     };

//     return {
//         user,
//         login,
//         isLoading,
//         errorMessage
//     };
// };

// export default useAuth;
