import api from './api';

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  checkAuth: () => api.get('/auth/check'),
};

export const applicationAPI = {
  create: (data) => api.post('/applications', data),
  getMyApplications: () => api.get('/applications/my'),
  addFeedback: (id, feedback) => api.put(`/applications/${id}/feedback`, { feedback }),
};

export const adminAPI = {
  getAllApplications: () => api.get('/admin/applications'),
  updateStatus: (id, status) => api.put(`/admin/applications/${id}/status`, { status }),
};