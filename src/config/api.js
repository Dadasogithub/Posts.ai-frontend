// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE_URL}/api/auth/login`,
    REGISTER: `${API_BASE_URL}/api/auth/register`,
  },
  POSTS: {
    PROFILE: `${API_BASE_URL}/api/posts/profile`,
    LIST: `${API_BASE_URL}/api/posts`,
    CREATE: `${API_BASE_URL}/api/posts`,
    UPDATE: (id) => `${API_BASE_URL}/api/posts/${id}`,
    DELETE: (id) => `${API_BASE_URL}/api/posts/${id}`,
  },
};

export default API_BASE_URL;