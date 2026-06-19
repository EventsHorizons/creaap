import * as Linking from 'expo-linking';
import { Platform } from 'react-native';

function webOrigin(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return process.env.EXPO_PUBLIC_AUTH_REDIRECT_ORIGIN?.trim() || 'http://localhost:8088';
}

/** URL where Supabase redirects after email confirmation. */
export function getAuthCallbackUrl(): string {
  if (Platform.OS === 'web') {
    return `${webOrigin()}/auth/callback`;
  }
  return Linking.createURL('auth/callback');
}

/** URL for password recovery deep link. */
export function getPasswordResetRedirectUrl(): string {
  if (Platform.OS === 'web') {
    return `${webOrigin()}/auth/reset-password`;
  }
  return Linking.createURL('auth/reset-password');
}
