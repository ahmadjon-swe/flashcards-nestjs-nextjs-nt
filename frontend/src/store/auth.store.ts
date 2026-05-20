'use client';

import { create } from 'zustand';
import { authService, User } from '@/services/auth.service';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isInitialized: boolean;
  // Actions
  initialize: () => Promise<void>;
  setUser: (user: User | null) => void;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: false,
  isInitialized: false,

  initialize: async () => {
    set({ isLoading: true });
    try {
      const user = await authService.getMe();
      set({ user, isInitialized: true, isLoading: false });
    } catch {
      // Not authenticated — that's fine
      set({ user: null, isInitialized: true, isLoading: false });
    }
  },

  setUser: (user) => set({ user }),

  logout: async () => {
    try {
      await authService.logout();
    } finally {
      set({ user: null });
    }
  },
}));
