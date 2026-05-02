import api from './api.js';

export const getCatalogReq = () => api.get('/dsa/catalog').then((r) => r.data);
export const getFlatReq = () => api.get('/dsa/flat').then((r) => r.data);
export const getTopicsReq = () => api.get('/dsa/topics').then((r) => r.data);
