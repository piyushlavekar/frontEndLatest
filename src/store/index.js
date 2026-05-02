import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice.js';
import dsaReducer from './slices/dsaSlice.js';
import progressReducer from './slices/progressSlice.js';
import themeReducer from './slices/themeSlice.js';
import uiReducer from './slices/uiSlice.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    dsa: dsaReducer,
    progress: progressReducer,
    theme: themeReducer,
    ui: uiReducer,
  },
});
