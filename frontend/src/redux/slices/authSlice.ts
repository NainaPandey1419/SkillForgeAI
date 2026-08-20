import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthResponse, User } from '@/types';
import { clearAuth, loadAuth, saveAuth, touchSession } from '@/services/storage';

type AuthState = {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
};

const persisted = loadAuth();
const initialState: AuthState = {
  user: persisted?.user ?? null,
  accessToken: persisted?.accessToken ?? null,
  refreshToken: persisted?.refreshToken ?? null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (_state, action: PayloadAction<AuthResponse>) => {
      saveAuth(action.payload);
      touchSession();
      return action.payload;
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      touchSession();
      if (state.accessToken && state.refreshToken) {
        saveAuth({ user: action.payload, accessToken: state.accessToken, refreshToken: state.refreshToken });
      }
    },
    logout: () => {
      clearAuth();
      return { user: null, accessToken: null, refreshToken: null };
    }
  }
});

export const { setCredentials, setUser, logout } = authSlice.actions;
export default authSlice.reducer;
