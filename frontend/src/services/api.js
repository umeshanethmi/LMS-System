import axios from 'axios';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn('Unauthorized request. Please log in again.');
    }
    return Promise.reject(error);
  }
);

const setAuthToken = (token) => {
  if (token) {
    client.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete client.defaults.headers.common.Authorization;
  }
};

const resource = (path) => ({
  list: (params) => client.get(path, { params }),
  get: (id) => client.get(`${path}/${id}`),
  create: (payload) => client.post(path, payload),
  update: (id, payload) => client.put(`${path}/${id}`, payload),
  remove: (id) => client.delete(`${path}/${id}`),
});

const api = {
  client,
  setAuthToken,
  users: resource('/users'),
  courses: resource('/courses'),
  lessons: resource('/lessons'),
  assignments: resource('/assignments'),
  submissions: resource('/submissions'),
  tickets: resource('/support-tickets'),
  notifications: {
    ...resource('/notifications'),
    markRead: (id) => client.patch(`/notifications/${id}/read`),
  },
};

export default api;
