// import { createContext, useContext, useEffect, useState } from "react";
// import { API } from "../services/authServices";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
// // console.log(user);
//   const fetchUser = async () => {
//     try {
//       const res = await API.get("/auth/me");
//       setUser(res.data.data);
//     } catch (err) {
//       console.log(err)
//       setUser(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUser();
//   }, []);

//   const login = async (form) => {
//     const res = await API.post("/auth/login", form);
//     setUser(res.data.data);
//     return res.data; 
//   };

 
//   const register = async (form) => {
//     await API.post("/auth/register", form);
//   };


//   const logout = async () => {
//     await API.post("/auth/logout");
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, register, logout, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);


import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { API } from "../services/authServices";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);


  // ==========================================
  // ✅ FETCH CURRENT USER
  // ==========================================
  const fetchUser = async () => {

    try {

      const res = await API.get("/auth/me");

      setUser(res.data.data);

    } catch (err) {

      // ✅ don't spam full error
      console.log("No active session");

      setUser(null);

    } finally {

      setLoading(false);

    }

  };


  // ==========================================
  // ✅ RUN ON APP START
  // ==========================================
  useEffect(() => {

    fetchUser();

  }, []);


  // ==========================================
  // ✅ LOGIN
  // ==========================================
  const login = async (form) => {

    const res = await API.post(
      "/auth/login",
      form
    );

    setUser(res.data.data);

    return res.data;

  };


  // ==========================================
  // ✅ REGISTER
  // ==========================================
  const register = async (form) => {

    await API.post(
      "/auth/register",
      form
    );

  };


  // ==========================================
  // ✅ LOGOUT
  // ==========================================
  const logout = async () => {

    await API.post("/auth/logout");

    setUser(null);

  };


  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};


export const useAuth = () => useContext(AuthContext);