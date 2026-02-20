// src/redux/store.ts
import { configureStore } from '@reduxjs/toolkit'; // Ensure this import is correct
import adminAuthReducer from './slices/adminAuthSlice';

export const store = configureStore({
  reducer: {
    adminAuth: adminAuthReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;