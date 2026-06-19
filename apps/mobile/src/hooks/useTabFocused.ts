import { useIsFocused } from '@react-navigation/native';

/** True when the current tab screen is visible (skips background tab queries). */
export function useTabFocused(): boolean {
  return useIsFocused();
}
