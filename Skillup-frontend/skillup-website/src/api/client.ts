import axios from 'axios';
import type { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import type { ApiResponse } from '../types/index.js';

// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8888',
  TIMEOUT: 15000,
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
};

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: API_CONFIG.HEADERS,
});

// Request interceptor to auto-attach Bearer token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for token expiration and security errors
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    // 401 Unauthorized - token invalid or expired
    if (error.response?.status === 401) {
      const hadToken = Boolean(localStorage.getItem('token'));
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      // Only redirect if current route requires authentication
      const isProtectedRoute = /^\/(student|instructor|profile|admin)/.test(window.location.pathname);
      if (hadToken && isProtectedRoute && window.location.pathname !== '/login') {
        window.location.href = '/login?expired=true';
      }
    }
    
    // 403 Forbidden - insufficient role clearance
    if (error.response?.status === 403) {
      console.warn('Security clearance warning: Access forbidden for current role credentials.');
    }
    
    return Promise.reject(error);
  }
);

// Generic API response handler
export const handleApiResponse = <T>(response: AxiosResponse<ApiResponse<T>>): T => {
  if (response.data.success) {
    return response.data.data;
  } else {
    throw new Error(response.data.message || 'API request failed');
  }
};

// Generic API error handler
export const handleApiError = (error: AxiosError): never => {
  if (error.response?.data) {
    const apiError = error.response.data as ApiResponse;
    throw new Error(apiError.message || 'API request failed');
  } else if (error.request) {
    throw new Error('Network error - unable to connect to Spring Boot backend');
  } else {
    throw new Error('Request configuration error');
  }
};

export default apiClient;
