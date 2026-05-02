import { createSlice } from '@reduxjs/toolkit';

const stored = typeof window !== 'undefined' ? localStorage.getItem('sidebarOpen') : null;

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    sidebarOpen: stored === null ? true : stored === 'true',
    paletteOpen: false,
  },
  reducers: {
    setSidebarOpen(state, action) {
      state.sidebarOpen = Boolean(action.payload);
      if (typeof window !== 'undefined')
        localStorage.setItem('sidebarOpen', String(state.sidebarOpen));
    },
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
      if (typeof window !== 'undefined')
        localStorage.setItem('sidebarOpen', String(state.sidebarOpen));
    },
    setPaletteOpen(state, action) {
      state.paletteOpen = Boolean(action.payload);
    },
    togglePalette(state) {
      state.paletteOpen = !state.paletteOpen;
    },
  },
});

export const { setSidebarOpen, toggleSidebar, setPaletteOpen, togglePalette } = uiSlice.actions;
export default uiSlice.reducer;
