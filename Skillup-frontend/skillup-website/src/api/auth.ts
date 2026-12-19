import apiClient from './client.js';
import type { 
  AuthResponse, 
  LoginCredentials, 
  RegisterData, 
  User,
  ApiResponse
} from '../types/index.js';
import type { AxiosError } from 'axios';

export const authApi = {
  // Register user
  register: async (userData: RegisterData): Promise<{ success: boolean; user: User; message?: string }> => {
    try {
      const response = await apiClient.post('/api/auth/register', userData);
      if (response.data.success) {
        const backendData = response.data.data;
        const user: User = {
          id: backendData.id,
          name: backendData.name,
          email: backendData.email,
          role: backendData.role,
          bio: backendData.bio
        };
        return {
          success: true,
          user,
          message: response.data.message
        };
      } else {
        throw new Error(response.data.message || 'Registration failed');
      }
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      if (axiosError.response?.data) {
        throw new Error(axiosError.response.data.message || 'Registration failed');
      }
      throw new Error(error instanceof Error ? error.message : 'Registration failed');
    }
  },

  // Login user
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post('/api/auth/login', credentials);
      if (response.data.success) {
        const backendData = response.data.data;
        
        const authResponse: AuthResponse = {
          success: true,
          data: {
            token: backendData.token,
            userId: backendData.id,
            user: {
              id: backendData.id,
              name: backendData.name,
              email: backendData.email,
              role: backendData.role
            }
          },
          message: response.data.message
        };
        
        // Securely store token and user in localStorage
        localStorage.setItem('token', backendData.token);
        localStorage.setItem('user', JSON.stringify(authResponse.data.user));
        
        return authResponse;
      } else {
        throw new Error(response.data.message || 'Authentication rejected');
      }
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;
      if (axiosError.response?.data) {
        throw new Error(axiosError.response.data.message || 'Authentication rejected');
      }
      throw new Error(error instanceof Error ? error.message : 'Network error during login');
    }
  },

  // Validate token with Spring Security backend
  validateToken: async (): Promise<{ valid: boolean; user?: User }> => {
    const token = localStorage.getItem('token');
    if (!token) {
      return { valid: false };
    }

    try {
      const response = await apiClient.get('/api/auth/validate');
      if (response.data.success && response.data.data) {
        const data = response.data.data;
        const user: User = {
          id: data.id,
          email: data.email,
          name: data.name,
          role: data.role,
          bio: data.bio
        };
        // Refresh local user state with current validated record
        localStorage.setItem('user', JSON.stringify(user));
        return { valid: true, user };
      }
      return { valid: false };
    } catch (error) {
      console.warn('Token validation failed on server:', error);
      // If server returns 401/invalid token, purge local credentials
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return { valid: false };
    }
  },

  // Logout
  logout: (): void => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Get current user from localStorage
  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        return null;
      }
    }
    return null;
  },

  // Get current token from localStorage
  getToken: (): string | null => {
    return localStorage.getItem('token');
  },

  // Check if authenticated
  isAuthenticated: (): boolean => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    return Boolean(token && user);
  }
};
