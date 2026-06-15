import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isDarkMode: false,
  isDrawerOpen: false,
  notification: null, // { message: string, type: 'ok' | 'info' }
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.isDarkMode = !state.isDarkMode;
      // We also need to update the DOM class when this happens
      if (state.isDarkMode) {
        document.body.classList.add('dark');
      } else {
        document.body.classList.remove('dark');
      }
    },
    toggleDrawer: (state, action) => {
      state.isDrawerOpen = action.payload !== undefined ? action.payload : !state.isDrawerOpen;
    },
    showNotification: (state, action) => {
      state.notification = action.payload;
    },
    clearNotification: (state) => {
      state.notification = null;
    },
  },
});

export const { toggleTheme, toggleDrawer, showNotification, clearNotification } = uiSlice.actions;
export default uiSlice.reducer;