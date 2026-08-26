import { create } from 'zustand';
import { deleteSecure, getSecure, setSecure } from '@/lib/secure-storage';

export type SessionUser = { id: string; name: string; email: string; phone?: string; role: 'player' | 'complex_owner' | 'complex_staff' | 'platform_admin' };
type SessionState = {
  hydrated: boolean; user: SessionUser | null; mode: 'player' | 'complex';
  hydrate: () => Promise<void>;
  signIn: (user: SessionUser, accessToken: string, refreshToken: string) => Promise<void>;
  signOut: () => Promise<void>;
  setMode: (mode: 'player' | 'complex') => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  hydrated: false, user: null, mode: 'player',
  hydrate: async () => {
    try { const raw = await getSecure('sale-cancha-user'); set({ user: raw ? JSON.parse(raw) : null, hydrated: true }); }
    catch { set({ user: null, hydrated: true }); }
  },
  signIn: async (user, accessToken, refreshToken) => {
    await Promise.all([setSecure('sale-cancha-user', JSON.stringify(user)), setSecure('sale-cancha-access', accessToken), setSecure('sale-cancha-refresh', refreshToken)]);
    set({ user, mode: user.role === 'player' ? 'player' : 'complex' });
  },
  signOut: async () => {
    await Promise.all([deleteSecure('sale-cancha-user'), deleteSecure('sale-cancha-access'), deleteSecure('sale-cancha-refresh')]);
    set({ user: null, mode: 'player' });
  },
  setMode: (mode) => set({ mode }),
}));
