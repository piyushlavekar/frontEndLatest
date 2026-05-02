import api from './api.js';

export const listProgressReq = () => api.get('/progress').then((r) => r.data);
export const upsertProgressReq = (payload) =>
  api.post('/progress', payload).then((r) => r.data);
export const statsReq = () => api.get('/progress/stats').then((r) => r.data);
export const revisionsReq = () => api.get('/progress/revisions').then((r) => r.data);

export const generateTestReq = (payload) =>
  api.post('/test/generate', payload).then((r) => r.data);
