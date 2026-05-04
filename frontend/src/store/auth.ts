import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserInfo } from '@/types/api';

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: UserInfo | null;
  setSession: (data: { accessToken: string; refreshToken: string; user: UserInfo }) => void;
  clear: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      setSession: (data) =>
        set({ accessToken: data.accessToken, refreshToken: data.refreshToken, user: data.user }),
      clear: () => set({ accessToken: null, refreshToken: null, user: null }),
    }),
    { name: 'prtd.auth' }
  )
);
