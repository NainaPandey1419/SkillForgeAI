import type { AuthResponse } from '@/types';

const key = 'skillforge.auth';

export const loadAuth = (): AuthResponse | null => {
  const raw = localStorage.getItem(key);
  return raw ? (JSON.parse(raw) as AuthResponse) : null;
};

export const saveAuth = (auth: AuthResponse) => localStorage.setItem(key, JSON.stringify(auth));
export const clearAuth = () => localStorage.removeItem(key);
