import { Stack } from 'expo-router';
import { useTheme } from '@design-system/theme/ThemeContext';

export default function PremiumLayout() {
  const { colors } = useTheme();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.bg.primary },
        animation: 'slide_from_right',
      }}
    />
  );
}
