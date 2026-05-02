import api from './api.js';

export const signupReq = (data) => api.post('/auth/signup', data).then((r) => r.data);
export const loginReq = (data) => api.post('/auth/login', data).then((r) => r.data);
export const meReq = () => api.get('/auth/me').then((r) => r.data);
export const updateMeReq = (data) => api.patch('/auth/me', data).then((r) => r.data);
