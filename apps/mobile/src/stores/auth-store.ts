import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { api } from '../api/client';

type User = { id: string; email: string };

type AuthState = {
  user: User | null;
  token: string | null;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  hydrated: false,
  hydrate: async () => {
    const token = await AsyncStorage.getItem('nivelia_token');
    if (!token) {
      set({ hydrated: true });
      return;
    }
    try {
      const { data } = await api.get<User>('/auth/me');
      set({ token, user: data, hydrated: true });
    } catch {
      await AsyncStorage.removeItem('nivelia_token');
      set({ token: null, user: null, hydrated: true });
    }
  },
  login: async (email, password) => {
    const { data } = await api.post<{ accessToken: string; user: User }>('/auth/login', { email, password });
    await AsyncStorage.setItem('nivelia_token', data.accessToken);
    set({ token: data.accessToken, user: data.user });
  },
  register: async (email, password) => {
    const { data } = await api.post<{ accessToken: string; user: User }>('/auth/register', { email, password });
    await AsyncStorage.setItem('nivelia_token', data.accessToken);
    set({ token: data.accessToken, user: data.user });
  },
  logout: async () => {
    await AsyncStorage.removeItem('nivelia_token');
    set({ token: null, user: null });
  }
}));
