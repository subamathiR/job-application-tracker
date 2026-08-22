import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('job_tracker_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth APIs
export const registerApi = (userData) => api.post('/auth/register', userData);
export const loginApi = (userData) => api.post('/auth/login', userData);
export const getMeApi = () => api.get('/auth/me');

// Application APIs
export const getApplicationsApi = (params) => api.get('/applications', { params });
export const getApplicationByIdApi = (id) => api.get(`/applications/${id}`);
export const createApplicationApi = (data) => api.post('/applications', data);
export const updateApplicationApi = (id, data) => api.put(`/applications/${id}`, data);
export const deleteApplicationApi = (id) => api.delete(`/applications/${id}`);

// Dashboard APIs
export const getDashboardStatsApi = () => api.get('/dashboard/stats');
export const getRecentApplicationsApi = (limit) => api.get('/dashboard/recent', { params: { limit } });
export const getInterviewsApi = () => api.get('/dashboard/interviews');

export default api;
