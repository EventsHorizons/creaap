import { useLayoutEffect } from 'react';
import { Platform } from 'react-native';
import { usePathname } from 'expo-router';
import { blurActiveElementOnWeb } from '@shared/utils/webA11y';

/**
 * Safety net for programmatic navigation on web.
 * Primary fix is blur-before-press in Button / IconButton / SettingsRow.
 */
export function useWebStackA11yFix(): void {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (Platform.OS !== 'web') return;
    blurActiveElementOnWeb();
  }, [pathname]);
}
