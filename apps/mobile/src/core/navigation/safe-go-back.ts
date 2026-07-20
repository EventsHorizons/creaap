import { useCallback } from 'react';
import { useNavigation, useRouter, type Href } from 'expo-router';
import { blurActiveElementOnWeb } from '@shared/utils/webA11y';

type NavigationLike = {
  canGoBack: () => boolean;
  goBack: () => void;
};

/**
 * Reliable back/dismiss/replace — avoids "GO_BACK was not handled by any navigator".
 * Order: dismiss modal → pop local stack → replace fallback (never orphan router.back()).
 */
export function safeGoBack(
  router: ReturnType<typeof useRouter>,
  navigation: NavigationLike,
  fallback: Href = '/(tabs)/discover',
) {
  blurActiveElementOnWeb();

  if (router.canDismiss()) {
    router.dismiss();
    return;
  }

  if (navigation.canGoBack()) {
    navigation.goBack();
    return;
  }

  router.replace(fallback);
}

export function useSafeGoBack(fallback: Href = '/(tabs)/discover') {
  const router = useRouter();
  const navigation = useNavigation();

  return useCallback(
    (overrideFallback?: Href) =>
      safeGoBack(router, navigation, overrideFallback ?? fallback),
    [router, navigation, fallback],
  );
}
