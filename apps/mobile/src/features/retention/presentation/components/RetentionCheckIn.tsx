import { useEffect } from 'react';
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';
import { useRetentionCheckIn } from '@features/retention/infrastructure/queries/useRetention';

const CHECKIN_KEY = 'creaap_retention_checkin_date';

async function readCheckInDate(): Promise<string | null> {
  if (Platform.OS === 'web') return localStorage.getItem(CHECKIN_KEY);
  return SecureStore.getItemAsync(CHECKIN_KEY);
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

/** Runs once per calendar day when the user is authenticated. */
export function RetentionCheckIn() {
  const user = useAuthStore((s) => s.user);
  const checkIn = useRetentionCheckIn();

  useEffect(() => {
    if (!user) return;

    let cancelled = false;
    const timer = setTimeout(() => {
      void (async () => {
        const last = await readCheckInDate();
        if (cancelled || last === todayKey()) return;
        checkIn.mutate();
      })();
    }, 2_500);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  return null;
}
