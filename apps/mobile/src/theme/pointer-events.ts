import type { ViewStyle } from 'react-native';

/** RN Web: pointerEvents must live on style, not as a View prop. */
export const pointerEventsNone = { pointerEvents: 'none' } satisfies ViewStyle;
export const pointerEventsBoxNone = { pointerEvents: 'box-none' } satisfies ViewStyle;
