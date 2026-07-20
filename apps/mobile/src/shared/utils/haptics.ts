import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useSettingsPreferencesStore } from '@features/settings/infrastructure/state/settingsPreferencesStore';

type ImpactStyle = Haptics.ImpactFeedbackStyle;

function hapticsAllowed(): boolean {
  if (Platform.OS === 'web') return false;
  return useSettingsPreferencesStore.getState().hapticsEnabled;
}

export async function impactAsync(style: ImpactStyle = Haptics.ImpactFeedbackStyle.Light) {
  if (!hapticsAllowed()) return;
  try {
    await Haptics.impactAsync(style);
  } catch {
    // Native haptics unavailable on some platforms/builds
  }
}

export async function selectionAsync() {
  if (!hapticsAllowed()) return;
  try {
    await Haptics.selectionAsync();
  } catch {
    // ignore
  }
}

export { Haptics };
