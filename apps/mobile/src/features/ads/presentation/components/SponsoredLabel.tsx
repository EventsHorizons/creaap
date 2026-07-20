import { Text, StyleSheet } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { fonts, typography, layout } from '@design-system/theme';
import { SPONSORED_LABEL } from './sponsored.constants';

/** Clear editorial sponsorship mark — never omit. */
export function SponsoredLabel({ label = SPONSORED_LABEL }: { label?: string }) {
  const { colors } = useTheme();
  return (
    <Text
      style={[styles.label, { color: colors.text.tertiary }]}
      accessibilityRole="text"
      accessibilityLabel={`Contenido ${label}`}
    >
      {label}
    </Text>
  );
}

const styles = StyleSheet.create({
  label: {
    ...typography.caption,
    fontFamily: fonts.mono,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginBottom: layout.space.xs,
  },
});
