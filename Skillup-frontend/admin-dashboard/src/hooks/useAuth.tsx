import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User, LoginRequest } from '../types';
import { apiService } from '../services/apiService';
import { AuthContext } from './useAuthContext';

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      // Check query param for SSO token handover from website (:5173)
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const ssoToken = urlParams.get('token');
        if (ssoToken) {
          localStorage.setItem('admin_token', ssoToken);
          // Strip token from URL bar without triggering a reload
          const cleanUrl = window.location.pathname;
          window.history.replaceState({}, document.title, cleanUrl);
        }
      } catch (err) {
        console.warn('SSO token extraction error:', err);
      }

      const token = localStorage.getItem('admin_token') || localStorage.getItem('token');
      if (token) {
        try {
          const userData = await apiService.validateToken();
          if (userData.role !== 'ADMIN') {
            throw new Error('Access denied: Administrator clearance required.');
          }
          setUser(userData);
        } catch (error) {
          console.error('Session validation rejected:', error);
          // Clear invalid tokens and reset auth state
          localStorage.removeItem('admin_token');
          localStorage.removeItem('token');
          setUser(null);
          // Force redirect to login if we're not already there
          if (window.location.pathname !== '/login') {
            window.location.href = '/login';
          }
        }
      } else {
        // No token found, ensure user is null
        setUser(null);
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (credentials: LoginRequest) => {
    const response = await apiService.login(credentials);
    if (response.user.role !== 'ADMIN') {
      localStorage.removeItem('admin_token');
      localStorage.removeItem('token');
      throw new Error('Access denied: Administrator privileges required.');
    }
    setUser(response.user);
  };

  const logout = () => {
    apiService.logout();
    localStorage.removeItem('admin_token');
    localStorage.removeItem('token');
    setUser(null);
  };

  const value = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
