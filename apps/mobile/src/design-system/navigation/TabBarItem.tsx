import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { CursorIcon, type CursorIconName } from '@design-system/icons';
import { useTheme } from '@design-system/theme/ThemeContext';
import { getTabBarColors, tabBarTokens } from '@design-system/theme/tab-bar';
import { wrapPressForWeb } from '@shared/utils/webA11y';
import { useExperience } from '@shared/hooks/useExperience';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface TabBarItemProps {
  icon: CursorIconName;
  accessibilityLabel: string;
  isFocused: boolean;
  onPress: () => void;
  onLongPress: () => void;
}

export function TabBarItem({
  icon,
  accessibilityLabel,
  isFocused,
  onPress,
  onLongPress,
}: TabBarItemProps) {
  const { theme, isDark } = useTheme();
  const { preset } = useExperience();
  const colors = getTabBarColors(theme, isDark);
  const pressed = useSharedValue(0);
  const spring = { ...tabBarTokens.spring, ...preset.spring };

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - pressed.value * (1 - tabBarTokens.pressScale) }],
  }));

  return (
    <AnimatedPressable
      onPress={wrapPressForWeb(onPress)}
      onLongPress={wrapPressForWeb(onLongPress)}
      onPressIn={() => {
        pressed.value = withSpring(1, spring);
      }}
      onPressOut={() => {
        pressed.value = withSpring(0, spring);
      }}
      accessibilityRole="button"
      accessibilityState={{ selected: isFocused }}
      accessibilityLabel={accessibilityLabel}
      style={styles.tab}
    >
      <Animated.View style={[styles.iconBox, animStyle]}>
        <CursorIcon
          name={icon}
          size={tabBarTokens.iconSize}
          strokeWidth={tabBarTokens.stroke}
          color={isFocused ? colors.iconActive : colors.iconInactive}
          tone="primary"
        />
      </Animated.View>
    </AnimatedPressable>
  );
}

const box = tabBarTokens.iconBox;

const styles = StyleSheet.create({
  tab: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    height: tabBarTokens.barHeight,
  },
  iconBox: {
    width: box,
    height: box,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
