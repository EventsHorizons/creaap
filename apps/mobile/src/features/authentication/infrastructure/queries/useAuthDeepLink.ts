import { useEffect } from 'react';
import * as Linking from 'expo-linking';
import { useRouter } from 'expo-router';
import { handleAuthCallbackUrl, isAuthCallbackUrl } from '@/lib/supabase/authCallback';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';

/** Handles Supabase email deep links (confirm + recovery). */
export function useAuthDeepLink() {
  const router = useRouter();
  const hydrate = useAuthStore((s) => s.hydrate);

  useEffect(() => {
    const process = async (url: string | null) => {
      if (!url || !isAuthCallbackUrl(url)) return;

      const result = await handleAuthCallbackUrl(url);
      if (result.status === 'none') return;

      if (result.status === 'error') {
        router.replace(`/(auth)/verify-email?error=${encodeURIComponent(result.message)}`);
        return;
      }

      if (result.status === 'recovery') {
        router.replace('/auth/reset-password');
        return;
      }

      await hydrate();
      router.replace('/');
    };

    void Linking.getInitialURL().then((url) => process(url));
    const sub = Linking.addEventListener('url', ({ url }) => {
      void process(url);
    });

    return () => sub.remove();
  }, [hydrate, router]);
}
