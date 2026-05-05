import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';

const UserAuthContext = createContext();

export const UserAuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const API = `${import.meta.env.VITE_API_URL}/users`;


  useEffect(() => {
    const token = localStorage.getItem('siteAuthToken');
    const email = localStorage.getItem('siteAuthEmail');
    const name = localStorage.getItem('siteAuthName');
    const role = localStorage.getItem('siteAuthRole');

    if (token && email) {
      setUser({ token, email, name, role });
    }
    setLoading(false);
  }, []);

  const registerUser = async (name, email, password) => {
    const { data } = await axios.post(`${API}/register`, { name, email, password });
    if (data.success) {
      localStorage.setItem('siteAuthToken', data.token);
      localStorage.setItem('siteAuthEmail', data.email);
      localStorage.setItem('siteAuthName', data.name);
      localStorage.setItem('siteAuthRole', data.role);
      setUser({ token: data.token, email: data.email, name: data.name, role: data.role });
    }
    return data;
  };

  const loginUser = async (email, password) => {
    const { data } = await axios.post(`${API}/login`, { email, password });
    if (data.success) {
      localStorage.setItem('siteAuthToken', data.token);
      localStorage.setItem('siteAuthEmail', data.email);
      localStorage.setItem('siteAuthName', data.name);
      localStorage.setItem('siteAuthRole', data.role);
      setUser({ token: data.token, email: data.email, name: data.name, role: data.role });
    }
    return data;
  };

  const forgotPassword = async (email) => {
    const { data } = await axios.post(`${API}/forgot-password`, { email });
    return data;
  };

  const resetPassword = async (token, newPassword) => {
    const { data } = await axios.post(`${API}/reset-password`, { token, newPassword });
    return data;
  };

  const logout = () => {
    localStorage.removeItem('siteAuthToken');
    localStorage.removeItem('siteAuthEmail');
    localStorage.removeItem('siteAuthRole');
    localStorage.removeItem('siteAuthMobile');
    setUser(null);
  };

  const updateProfile = async (userData) => {
    const { data } = await axios.put(`${API}/profile`, userData, {
      headers: { Authorization: `Bearer ${user?.token}` }
    });
    if (data.success) {
      localStorage.setItem('siteAuthToken', data.token);
      localStorage.setItem('siteAuthEmail', data.email);
      localStorage.setItem('siteAuthName', data.name);
      localStorage.setItem('siteAuthRole', data.role);
      localStorage.setItem('siteAuthMobile', data.mobile || '');
      setUser({ token: data.token, email: data.email, name: data.name, role: data.role, mobile: data.mobile });
    }
    return data;
  };

  return (
    <UserAuthContext.Provider value={{
      user,
      loading,
      registerUser,
      loginUser,
      forgotPassword,
      resetPassword,
      updateProfile,
      logout
    }}>
      {children}
    </UserAuthContext.Provider>
  );
};

export const useUserAuth = () => useContext(UserAuthContext);
