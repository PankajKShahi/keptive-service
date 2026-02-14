import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, isLoginModalOpen: false, location : "Fetching Location..." },
  reducers: {
    setLoginModal: (state, action) => { state.isLoginModalOpen = action.payload; },
    login: (state, action) => { state.user = action.payload; state.isLoginModalOpen = false; },
    setLocation: (state, action) => { state.location = action.payload; },
    logout: (state) => { state.user = null; },
  },
});

export const { setLoginModal, login, logout, setLocation } = authSlice.actions;
export default authSlice.reducer;