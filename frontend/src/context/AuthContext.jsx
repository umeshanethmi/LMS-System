import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import api from '../services/api';

export const AuthContext = createContext({});

const STORAGE_KEY = 'lms_user';
const TOKEN_KEY = 'lms_token';
const DEMO_ROLES = ['student', 'teacher', 'admin', 'counselor', 'it'];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      return cached ? JSON.parse(cached) : null;
    } catch (error) {
      console.error('Failed to parse user from local storage:', error);
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(TOKEN_KEY);
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      api.setAuthToken(token);
    }
    // Auto-logout if using demo token
    if (token === 'demo-token') {
      console.warn('Clearing demo token');
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
      setToken(null);
      api.setAuthToken(null);
    }
  }, [token]);

  const persistAuth = useCallback((payload) => {
    setUser(payload.user);
    setToken(payload.token);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload.user));
    localStorage.setItem(TOKEN_KEY, payload.token);
    api.setAuthToken(payload.token);
  }, []);

  const login = useCallback(async (credentials) => {
    setLoading(true);
    try {
      const { data } = await api.client.post('/auth/login', credentials);
      persistAuth(data);
      return data;
    } catch (err) {
      console.error('Login failed:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [persistAuth]);

  const register = useCallback(async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.client.post('/auth/register', payload);
      persistAuth(data);
      return data;
    } catch (err) {
      console.error('Registration failed:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [persistAuth]);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(TOKEN_KEY);
    api.setAuthToken(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      login,
      register,
      logout,
      hasRole: (roles = []) => (user ? roles.includes(user.role) : false),
      switchRole: (role) => {
        if (!user || !DEMO_ROLES.includes(role)) return;
        const updated = { ...user, role };
        setUser(updated);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      },
      isAuthenticated: Boolean(token),
    }),
    [user, token, loading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
