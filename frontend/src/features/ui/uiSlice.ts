import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type Toast = { id: string; title: string; description?: string; tone?: 'success' | 'error' | 'info' };

const uiSlice = createSlice({
  name: 'ui',
  initialState: { theme: localStorage.getItem('theme') ?? 'dark', toasts: [] as Toast[] },
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', state.theme);
    },
    pushToast: (state, action: PayloadAction<Omit<Toast, 'id'>>) => {
      state.toasts.push({ id: crypto.randomUUID(), ...action.payload });
    },
    dismissToast: (state, action: PayloadAction<string>) => {
      state.toasts = state.toasts.filter((toast) => toast.id !== action.payload);
    }
  }
});

export const { toggleTheme, pushToast, dismissToast } = uiSlice.actions;
export default uiSlice.reducer;
