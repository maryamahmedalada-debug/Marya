import { create } from 'zustand';
import type { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  clearAuth: () => void;
  isAuthenticated: () => boolean;
}

const storedUser = localStorage.getItem('marya_user');
const storedToken = localStorage.getItem('marya_token');

export const useAuthStore = create<AuthState>((set, get) => ({
  user: storedUser ? JSON.parse(storedUser) : null,
  token: storedToken,
  setAuth: (user, token) => {
    localStorage.setItem('marya_token', token);
    localStorage.setItem('marya_user', JSON.stringify(user));
    set({ user, token });
  },
  clearAuth: () => {
    localStorage.removeItem('marya_token');
    localStorage.removeItem('marya_user');
    set({ user: null, token: null });
  },
  isAuthenticated: () => !!get().token,
}));
