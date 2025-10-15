import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/api/auth/register', data),
  login: (data) => api.post('/api/auth/login', data),
};

export const userAPI = {
  getProfile: () => api.get('/api/users/me'),
  updateProfile: (data) => api.put('/api/users/me', data),
  getAchievements: () => api.get('/api/users/me/achievements'),
  getLeaderboard: (limit = 10) => api.get(`/api/users/leaderboard?limit=${limit}`),
};

export const transactionAPI = {
  create: (data) => api.post('/api/transactions', data),
  getAll: (params) => api.get('/api/transactions', { params }),
  getOne: (id) => api.get(`/api/transactions/${id}`),
  update: (id, data) => api.put(`/api/transactions/${id}`, data),
  delete: (id) => api.delete(`/api/transactions/${id}`),
};

export const goalAPI = {
  create: (data) => api.post('/api/goals', data),
  getAll: (params) => api.get('/api/goals', { params }),
  getOne: (id) => api.get(`/api/goals/${id}`),
  update: (id, data) => api.put(`/api/goals/${id}`, data),
  delete: (id) => api.delete(`/api/goals/${id}`),
};

export const dashboardAPI = {
  get: () => api.get('/api/dashboard'),
};

export default api;





