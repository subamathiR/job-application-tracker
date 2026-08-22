import React, { createContext, useContext, useState, useEffect } from 'react';
import { getMeApi, loginApi, registerApi } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('job_tracker_token'));
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  useEffect(() => {
    const fetchCurrentUser = async () => {
      if (token) {
        try {
          const response = await getMeApi();
          setUser(response.data);
        } catch (error) {
          console.error('Failed to load user:', error);
          logout();
        }
      }
      setLoading(false);
    };

    fetchCurrentUser();
  }, [token]);

  const login = async (credentials) => {
    const response = await loginApi(credentials);
    const { token: newToken, ...userData } = response.data;
    localStorage.setItem('job_tracker_token', newToken);
    setToken(newToken);
    setUser(userData);
    showToast(`Welcome back, ${userData.name}!`);
    return response.data;
  };

  const register = async (userData) => {
    const response = await registerApi(userData);
    const { token: newToken, ...newUser } = response.data;
    localStorage.setItem('job_tracker_token', newToken);
    setToken(newToken);
    setUser(newUser);
    showToast('Account registered successfully!');
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('job_tracker_token');
    setToken(null);
    setUser(null);
    showToast('Logged out successfully', 'info');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!token && !!user,
        showToast,
        toast
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
