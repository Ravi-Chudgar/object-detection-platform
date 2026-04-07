import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});

export const detectAPI = {
  detect: async (imageFile, confidence = 0.5) => {
    const formData = new FormData();
    formData.append('image', imageFile);
    formData.append('confidence', confidence);
    return api.post('/detection-sessions/detect/', formData);
  },

  getSession: async (sessionId) => {
    return api.get(`/detection-sessions/${sessionId}/`);
  },

  listSessions: async () => {
    return api.get('/detection-sessions/');
  },

  getSummary: async () => {
    return api.get('/detection-sessions/summary/');
  },

  getStatistics: async () => {
    return api.get('/detection-sessions/statistics/');
  },

  getDetections: async (sessionId) => {
    return api.get('/detections/', { params: { session_id: sessionId } });
  },

  getHealth: async () => {
    return api.get('/health/health/');
  },
};

export default api;
