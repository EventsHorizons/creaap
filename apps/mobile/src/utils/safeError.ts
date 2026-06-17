import { Alert } from 'react-native';
import { ApiClientError } from '@/services/api';

const FRIENDLY: Record<number, string> = {
  400: 'Revisa los datos e inténtalo de nuevo.',
  401: 'Tu sesión expiró. Inicia sesión otra vez.',
  403: 'No tienes permiso para esta acción.',
  404: 'No encontramos lo que buscas.',
  413: 'El archivo es demasiado grande.',
  429: 'Demasiadas acciones seguidas. Espera un momento.',
  500: 'Algo salió mal. Inténtalo más tarde.',
};

export function getSafeErrorMessage(error: unknown, fallback = 'Algo salió mal'): string {
  if (error instanceof ApiClientError) {
    if (error.statusCode === 403) {
      if (error.message && error.message !== 'Forbidden' && error.message.length < 120) {
        return error.message;
      }
      return 'No tienes permiso para esta acción.';
    }
    if (error.statusCode === 429) return FRIENDLY[429];
    const generic = FRIENDLY[error.statusCode];
    if (generic && error.statusCode >= 500) return generic;
    if (error.message && error.message.length < 120) return error.message;
    return FRIENDLY[error.statusCode] ?? fallback;
  }
  if (error instanceof Error && error.message.length < 120) return error.message;
  return fallback;
}

export function showSafeError(error: unknown, fallback?: string) {
  Alert.alert('Error', getSafeErrorMessage(error, fallback));
}

export function showSafeSuccess(title: string, message?: string) {
  Alert.alert(title, message);
}
