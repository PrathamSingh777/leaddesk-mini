import axios from 'axios';
import { auth } from './firebase.js';

// Base API setup
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to dynamically inject the Firebase ID Token
api.interceptors.request.use(
  async (config) => {
    const currentUser = auth ? auth.currentUser : null;
    if (currentUser) {
      try {
        // Force refresh token if close to expiry
        const token = await currentUser.getIdToken(false);
        config.headers.Authorization = `Bearer ${token}`;
      } catch (error) {
        console.error('Axios interceptor failed to fetch authentication token:', error);
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
