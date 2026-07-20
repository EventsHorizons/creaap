import { Platform } from 'react-native';

/** Blur focused element before stack transitions on web (avoids aria-hidden + focus warnings). */
export function blurActiveElementOnWeb(): void {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;

  const active = document.activeElement;
  if (active instanceof HTMLElement && active !== document.body) {
    active.blur();
  }
}

/** Wrap a press handler so focus is released before side effects (navigation, modals). */
export function wrapPressForWeb(handler?: () => void): () => void {
  return () => {
    blurActiveElementOnWeb();
    handler?.();
  };
}
