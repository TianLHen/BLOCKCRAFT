import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, AuthCredentials } from '../types';
import api from '../services/api';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  login: (credentials: AuthCredentials) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      
      setUser: (user) => set({ 
        user, 
        isAuthenticated: !!user 
      }),
      
      setToken: (token) => set({ 
        token,
        isAuthenticated: !!token 
      }),
      
      setLoading: (isLoading) => set({ isLoading }),
      
      login: async (credentials: AuthCredentials) => {
        set({ isLoading: true });
        try {
          const response = await api.login(credentials);
          if (response.success && response.data) {
            set({ 
              token: response.data.token,
              user: response.data.user as User,
              isAuthenticated: true,
              isLoading: false,
            });
          } else {
            throw new Error(response.error || '登录失败');
          }
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },
      
      logout: () => {
        api.logout();
        set({ 
          user: null, 
          token: null, 
          isAuthenticated: false 
        });
      },
    }),
    {
      name: 'blockcraft-auth',
      partialize: (state) => ({
        token: state.token,
        user: state.user,
      }),
    }
  )
);
