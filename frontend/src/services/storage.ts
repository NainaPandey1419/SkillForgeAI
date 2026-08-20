import type { AuthResponse } from '@/types';

const key = 'skillforge.auth';
const sessionKey = 'skillforge.session';
const profileDraftKey = 'skillforge.profileDraft';

export type SessionPreferences = {
  timeoutMinutes: number;
  lastActiveAt: number;
};

export const loadAuth = (): AuthResponse | null => {
  const raw = sessionStorage.getItem(key);
  return raw ? (JSON.parse(raw) as AuthResponse) : null;
};

export const saveAuth = (auth: AuthResponse) => sessionStorage.setItem(key, JSON.stringify(auth));
export const clearAuth = () => sessionStorage.removeItem(key);

export const loadSessionPreferences = (): SessionPreferences => {
  const raw = localStorage.getItem(sessionKey);
  return raw ? (JSON.parse(raw) as SessionPreferences) : { timeoutMinutes: 60, lastActiveAt: Date.now() };
};

export const saveSessionPreferences = (preferences: SessionPreferences) => localStorage.setItem(sessionKey, JSON.stringify(preferences));

export const touchSession = () => {
  const current = loadSessionPreferences();
  saveSessionPreferences({ ...current, lastActiveAt: Date.now() });
};

export const isSessionExpired = () => {
  const current = loadSessionPreferences();
  return Date.now() - current.lastActiveAt > current.timeoutMinutes * 60 * 1000;
};

export const saveProfileDraft = (draft: unknown) => localStorage.setItem(profileDraftKey, JSON.stringify(draft));
export const loadProfileDraft = <T>() => {
  const raw = localStorage.getItem(profileDraftKey);
  return raw ? (JSON.parse(raw) as T) : null;
};
export const clearProfileDraft = () => localStorage.removeItem(profileDraftKey);
