import React, { createContext, useContext, useState } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password, employeeId = null) => {
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password, employee_id: employeeId });
      if (!data || data.success === false) {
        return { success: false, message: data?.message || 'Invalid email or password' };
      }
      const rawRole = (data.user?.role || '').toLowerCase();
      const normalizedRole = rawRole === 'health_officer' ? 'officer' : rawRole;
      const userWithNormalizedRole = {
        ...data.user,
        role: normalizedRole
      };
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(userWithNormalizedRole));
      setUser(userWithNormalizedRole);
      return { success: true, user: userWithNormalizedRole };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', payload);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Registration failed' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
