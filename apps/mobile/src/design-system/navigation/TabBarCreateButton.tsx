import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { CursorIcon } from '@design-system/icons';
import { useTheme } from '@design-system/theme/ThemeContext';
import { getTabBarColors, tabBarTokens } from '@design-system/theme/tab-bar';
import { wrapPressForWeb } from '@shared/utils/webA11y';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface TabBarCreateButtonProps {
  onPress: () => void;
}

export function TabBarCreateButton({ onPress }: TabBarCreateButtonProps) {
  const { theme, isDark } = useTheme();
  const colors = getTabBarColors(theme, isDark);
  const pressed = useSharedValue(0);
  const [isPressed, setIsPressed] = useState(false);
  const spring = tabBarTokens.spring;

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - pressed.value * (1 - tabBarTokens.pressScale) }],
  }));

  const onPressIn = useCallback(() => {
    pressed.value = withSpring(1, spring);
    setIsPressed(true);
  }, [pressed, spring]);

  const onPressOut = useCallback(() => {
    pressed.value = withSpring(0, spring);
    setIsPressed(false);
  }, [pressed, spring]);

  return (
    <AnimatedPressable
      onPress={wrapPressForWeb(onPress)}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      accessibilityRole="button"
      accessibilityLabel="Crear"
      style={styles.tab}
    >
      <Animated.View style={[styles.iconBox, animStyle]}>
        <CursorIcon
          name="sparkles"
          size={tabBarTokens.iconSize}
          strokeWidth={tabBarTokens.stroke}
          color={isPressed ? theme.coral : colors.iconInactive}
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
