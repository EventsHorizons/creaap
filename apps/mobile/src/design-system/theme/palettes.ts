/** Re-export semantic themes — compat layer for @design-system/theme/palettes imports */
import { StyleSheet } from 'react-native';

export {
  createLightTheme,
  createDarkTheme,
  createHighContrastTheme,
  createHighContrastLightTheme,
  createHighContrastDarkTheme,
  buildThemePalette,
  lightTheme,
  darkTheme,
  lightColors,
  darkColors,
  highContrastLightColors,
  highContrastDarkColors,
  type SemanticTheme,
  type ColorPalette,
  type ThemeMode,
} from './tokens/color.semantic';

export const hairlineWidth = StyleSheet.hairlineWidth;
