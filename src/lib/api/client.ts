import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
apiClient.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const galleryApi = {
  async getAll(filters?: Record<string, any>) {
    const { data } = await apiClient.get('/galleries', { params: filters });
    return data;
  },

  async getById(id: string) {
    const { data } = await apiClient.get(`/galleries/${id}`);
    return data;
  },

  async search(query: string) {
    const { data } = await apiClient.get('/galleries/search', { params: { q: query } });
    return data;
  },
};

export const authApi = {
  async register(email: string, password: string, name: string) {
    const { data } = await apiClient.post('/auth/register', { email, password, name });
    return data;
  },

  async login(email: string, password: string) {
    const { data } = await apiClient.post('/auth/login', { email, password });
    return data;
  },

  async logout() {
    await apiClient.post('/auth/logout');
  },

  async getCurrentUser() {
    const { data } = await apiClient.get('/auth/me');
    return data;
  },
};

export const userApi = {
  async getPreferences() {
    const { data } = await apiClient.get('/users/preferences');
    return data;
  },

  async updatePreferences(preferences: any) {
    const { data } = await apiClient.put('/users/preferences', preferences);
    return data;
  },
};

export default apiClient;
