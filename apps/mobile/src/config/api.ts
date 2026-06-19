import Constants from 'expo-constants';
import { Platform } from 'react-native';

function resolveApiUrl(): string {
  const envUrl = process.env.EXPO_PUBLIC_API_URL?.trim();

  if (Platform.OS === 'web') {
    return envUrl ?? 'http://localhost:3001/api/v1';
  }

  // APK / build standalone: usar URL embebida en build (EAS env)
  if (envUrl && !envUrl.includes('localhost') && !envUrl.includes('127.0.0.1')) {
    return envUrl;
  }

  // Expo Go / dev: Metro host = IP del PC en LAN
  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri) {
    return `http://${hostUri.split(':')[0]}:3001/api/v1`;
  }

  return envUrl ?? 'http://localhost:3001/api/v1';
}

export const API_URL = resolveApiUrl();
