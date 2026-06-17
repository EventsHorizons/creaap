import { useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { useRetentionCheckIn } from '@/hooks/useRetention';

/** Runs once per calendar day when the user is authenticated. */
export function RetentionCheckIn() {
  const user = useAuthStore((s) => s.user);
  const checkIn = useRetentionCheckIn();

  useEffect(() => {
    if (!user) return;
    checkIn.mutate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  return null;
}
