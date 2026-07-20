import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import type { AnimationSpeed } from '@design-system/theme/motion-system';

const KEY = 'creaap_settings_prefs';

export interface NotificationPreferences {
  likes: boolean;
  comments: boolean;
  followers: boolean;
  collaborations: boolean;
  messages: boolean;
  saved: boolean;
  recommendations: boolean;
}

export interface PrivacyPreferences {
  whoCanFollow: 'everyone' | 'approved' | 'nobody';
  whoCanMessage: 'everyone' | 'followers' | 'nobody';
  contentVisibility: 'public' | 'followers' | 'private';
  openToCollaborate: boolean;
}

export interface SettingsPreferences {
  notifications: NotificationPreferences;
  privacy: PrivacyPreferences;
  language: 'es' | 'en';
  animationSpeed: AnimationSpeed;
  autoplayVideos: boolean;
  hapticsEnabled: boolean;
  discoverSwipeHintSeen: boolean;
}

export const DEFAULT_SETTINGS_PREFERENCES: SettingsPreferences = {
  notifications: {
    likes: true,
    comments: true,
    followers: true,
    collaborations: true,
    messages: true,
    saved: true,
    recommendations: true,
  },
  privacy: {
    whoCanFollow: 'everyone',
    whoCanMessage: 'everyone',
    contentVisibility: 'public',
    openToCollaborate: true,
  },
  language: 'es',
  animationSpeed: 'balanced',
  autoplayVideos: true,
  hapticsEnabled: true,
  discoverSwipeHintSeen: false,
};

async function readRaw(): Promise<string | null> {
  if (Platform.OS === 'web') return localStorage.getItem(KEY);
  return SecureStore.getItemAsync(KEY);
}

async function writeRaw(value: string): Promise<void> {
  if (Platform.OS === 'web') {
    localStorage.setItem(KEY, value);
    return;
  }
  await SecureStore.setItemAsync(KEY, value);
}

export async function loadSettingsPreferences(): Promise<SettingsPreferences> {
  try {
    const raw = await readRaw();
    if (!raw) return { ...DEFAULT_SETTINGS_PREFERENCES };
    const parsed = JSON.parse(raw) as Partial<SettingsPreferences> & { reduceMotion?: boolean };
    const animationSpeed =
      parsed.animationSpeed ??
      (parsed.reduceMotion === true ? 'calm' : parsed.reduceMotion === false ? 'balanced' : undefined);

    return {
      ...DEFAULT_SETTINGS_PREFERENCES,
      ...parsed,
      animationSpeed: animationSpeed ?? DEFAULT_SETTINGS_PREFERENCES.animationSpeed,
      hapticsEnabled: parsed.hapticsEnabled ?? DEFAULT_SETTINGS_PREFERENCES.hapticsEnabled,
      discoverSwipeHintSeen:
        parsed.discoverSwipeHintSeen ?? DEFAULT_SETTINGS_PREFERENCES.discoverSwipeHintSeen,
      notifications: { ...DEFAULT_SETTINGS_PREFERENCES.notifications, ...parsed.notifications },
      privacy: { ...DEFAULT_SETTINGS_PREFERENCES.privacy, ...parsed.privacy },
    };
  } catch {
    return { ...DEFAULT_SETTINGS_PREFERENCES };
  }
}

export async function saveSettingsPreferences(prefs: SettingsPreferences): Promise<void> {
  await writeRaw(JSON.stringify(prefs));
}
