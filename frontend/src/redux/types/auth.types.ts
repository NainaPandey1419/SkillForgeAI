import type { AuthResponse, User } from '@/types';

export type AuthState = AuthResponse & {
  user: User | null;
};
