import { create } from 'zustand';
import type { AnimationSpeed } from '@design-system/theme/motion-system';
import {
  DEFAULT_SETTINGS_PREFERENCES,
  loadSettingsPreferences,
  saveSettingsPreferences,
  type NotificationPreferences,
  type PrivacyPreferences,
  type SettingsPreferences,
} from './settingsPreferencesStorage';

interface SettingsPreferencesState extends SettingsPreferences {
  hydrated: boolean;
  hydrate: () => Promise<void>;
  setNotification: (key: keyof NotificationPreferences, value: boolean) => void;
  setPrivacy: <K extends keyof PrivacyPreferences>(key: K, value: PrivacyPreferences[K]) => void;
  setLanguage: (language: SettingsPreferences['language']) => void;
  setAnimationSpeed: (speed: AnimationSpeed) => void;
  setAutoplayVideos: (value: boolean) => void;
  setHapticsEnabled: (value: boolean) => void;
  setDiscoverSwipeHintSeen: (value: boolean) => void;
}

function persist(get: () => SettingsPreferencesState) {
  const {
    hydrated,
    hydrate,
    setNotification,
    setPrivacy,
    setLanguage,
    setAnimationSpeed,
    setAutoplayVideos,
    setHapticsEnabled,
    setDiscoverSwipeHintSeen,
    ...prefs
  } = get();
  void saveSettingsPreferences(prefs);
}

export const useSettingsPreferencesStore = create<SettingsPreferencesState>((set, get) => ({
  ...DEFAULT_SETTINGS_PREFERENCES,
  hydrated: false,

  hydrate: async () => {
    const prefs = await loadSettingsPreferences();
    set({ ...prefs, hydrated: true });
  },

  setNotification: (key, value) => {
    set((state) => ({
      notifications: { ...state.notifications, [key]: value },
    }));
    persist(get);
  },

  setPrivacy: (key, value) => {
    set((state) => ({
      privacy: { ...state.privacy, [key]: value },
    }));
    persist(get);
  },

  setLanguage: (language) => {
    set({ language });
    persist(get);
  },

  setAnimationSpeed: (animationSpeed) => {
    set({ animationSpeed });
    persist(get);
  },

  setAutoplayVideos: (autoplayVideos) => {
    set({ autoplayVideos });
    persist(get);
  },

  setHapticsEnabled: (hapticsEnabled) => {
    set({ hapticsEnabled });
    persist(get);
  },

  setDiscoverSwipeHintSeen: (discoverSwipeHintSeen) => {
    set({ discoverSwipeHintSeen });
    persist(get);
  },
}));

export type { NotificationPreferences, PrivacyPreferences, SettingsPreferences };
