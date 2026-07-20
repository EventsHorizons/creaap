import { Alert, Platform } from 'react-native';

/** Cross-platform confirm — Alert.alert multi-button is unreliable on web. */
export function confirmAsync(
  title: string,
  message: string,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
): Promise<boolean> {
  if (Platform.OS === 'web') {
    return Promise.resolve(window.confirm(`${title}\n\n${message}`));
  }

  return new Promise((resolve) => {
    Alert.alert(title, message, [
      { text: cancelLabel, style: 'cancel', onPress: () => resolve(false) },
      { text: confirmLabel, style: 'destructive', onPress: () => resolve(true) },
    ]);
  });
}
