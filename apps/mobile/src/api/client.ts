import AsyncStorage from '@react-native-async-storage/async-storage';
import { getExpoGoProjectConfig } from 'expo';
import Constants from 'expo-constants';
import axios from 'axios';
import { resolveApiBaseUrl } from './base-url';

const expoGoProjectConfig = getExpoGoProjectConfig();

export const apiBaseURL = resolveApiBaseUrl(process.env.EXPO_PUBLIC_API_URL, [
  Constants.expoConfig?.hostUri,
  expoGoProjectConfig?.debuggerHost,
  Constants.linkingUri,
  Constants.experienceUrl
]);

export const api = axios.create({
  baseURL: apiBaseURL,
  timeout: 15000
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('nivelia_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function apiErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { message?: unknown } | undefined;
    if (Array.isArray(data?.message)) return data.message.join('\n');
    if (typeof data?.message === 'string') return data.message;
    if (error.request) {
      return 'No se pudo conectar con la API. Revisa que el servidor esté corriendo y que tu teléfono esté en la misma red que esta computadora.';
    }
  }
  return 'No fue posible completar la operación.';
}
