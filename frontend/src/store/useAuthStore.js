import { create } from 'zustand';
import { authAPI, userAPI } from '../lib/api';

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  isLoading: false,
  error: null,

  login: async (credentials) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authAPI.login(credentials);
      const { access_token } = response.data;
      localStorage.setItem('token', access_token);
      set({ token: access_token });
      
      // Fetch user profile
      const userResponse = await userAPI.getProfile();
      set({ user: userResponse.data, isLoading: false });
      return true;
    } catch (error) {
      set({ 
        error: error.response?.data?.detail || 'Login failed',
        isLoading: false 
      });
      return false;
    }
  },

  register: async (userData) => {
    set({ isLoading: true, error: null });
    try {
      await authAPI.register(userData);
      // Auto-login after registration
      const success = await useAuthStore.getState().login({
        email: userData.email,
        password: userData.password,
      });
      return success;
    } catch (error) {
      set({ 
        error: error.response?.data?.detail || 'Registration failed',
        isLoading: false 
      });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },

  fetchUser: async () => {
    set({ isLoading: true });
    try {
      const response = await userAPI.getProfile();
      set({ user: response.data, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
    }
  },

  updateUser: (userData) => {
    set({ user: userData });
  },
}));





