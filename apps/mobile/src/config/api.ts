import Constants from 'expo-constants';
import { Platform } from 'react-native';

/** IP del dev server (Metro) — mismo host que el teléfono debe usar para la API en LAN */
function getDevHost(): string {
  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri) {
    return hostUri.split(':')[0] ?? 'localhost';
  }
  return 'localhost';
}

function resolveApiUrl(): string {
  const envUrl = process.env.EXPO_PUBLIC_API_URL;

  if (Platform.OS === 'web') {
    return envUrl ?? 'http://localhost:3001/api/v1';
  }

  // En Expo Go, localhost apunta al teléfono — usar la IP de tu PC en la red local
  if (!envUrl || envUrl.includes('localhost') || envUrl.includes('127.0.0.1')) {
    return `http://${getDevHost()}:3001/api/v1`;
  }

  return envUrl;
}

export const API_URL = resolveApiUrl();
