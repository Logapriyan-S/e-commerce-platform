// src/redux/slices/adminAuthSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit'; // Ensure this import is correct

interface AdminAuthState {
  isAdminAuthenticated: boolean;
  adminUsername: string | null;
  accessToken: string | null;
  refreshToken: string | null;
}

const initialAdminAuthState: AdminAuthState = {
  isAdminAuthenticated: false,
  adminUsername: null,
  accessToken: null,
  refreshToken: null,
};

const adminAuthSlice = createSlice({
  name: 'adminAuth',
  initialState: initialAdminAuthState,
  reducers: {
    adminLogin: (state: AdminAuthState, action: PayloadAction<{ username: string; accessToken: string; refreshToken: string }>) => { // CRITICAL FIX: Explicitly type state
      state.isAdminAuthenticated = true;
      state.adminUsername = action.payload.username;
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      localStorage.setItem('adminAccessToken', action.payload.accessToken);
      localStorage.setItem('adminRefreshToken', action.payload.refreshToken);
      localStorage.setItem('adminUsername', action.payload.username);
    },
    adminLogout: (state: AdminAuthState) => { // CRITICAL FIX: Explicitly type state
      state.isAdminAuthenticated = false;
      state.adminUsername = null;
      state.accessToken = null;
      state.refreshToken = null;
      localStorage.removeItem('adminAccessToken');
      localStorage.removeItem('adminRefreshToken');
      localStorage.removeItem('adminUsername');
    },
  },
});

export const { adminLogin, adminLogout } = adminAuthSlice.actions;
export default adminAuthSlice.reducer;