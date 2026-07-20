import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { CursorIcon, type CursorIconName } from '@design-system/icons';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, layout, hairlineWidth } from '@design-system/theme';
import { getSidebarNavColors, sidebarNavTokens } from '@design-system/theme/sidebar-nav';
import { wrapPressForWeb } from '@shared/utils/webA11y';
import { useExperience } from '@shared/hooks/useExperience';
import { tabBarTokens } from '@design-system/theme/tab-bar';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface SidebarNavItemProps {
  icon: CursorIconName;
  label: string;
  isFocused: boolean;
  onPress: () => void;
  badge?: number;
}

export function SidebarNavItem({
  icon,
  label,
  isFocused,
  onPress,
  badge,
}: SidebarNavItemProps) {
  const { theme, isDark } = useTheme();
  const { preset } = useExperience();
  const colors = getSidebarNavColors(theme, isDark);
  const pressed = useSharedValue(0);
  const spring = { ...tabBarTokens.spring, ...preset.spring };

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - pressed.value * (1 - sidebarNavTokens.pressScale) }],
  }));

  return (
    <AnimatedPressable
      onPress={wrapPressForWeb(onPress)}
      onPressIn={() => {
        pressed.value = withSpring(1, spring);
      }}
      onPressOut={() => {
        pressed.value = withSpring(0, spring);
      }}
      accessibilityRole="button"
      accessibilityState={{ selected: isFocused }}
      accessibilityLabel={label}
      style={[styles.item, isFocused && { backgroundColor: colors.capsuleFill }]}
    >
      <Animated.View style={[styles.row, animStyle]}>
        <View style={styles.iconBox}>
          <CursorIcon
            name={icon}
            size={sidebarNavTokens.iconSize}
            strokeWidth={sidebarNavTokens.stroke}
            color={isFocused ? colors.iconActive : colors.iconInactive}
            tone="primary"
          />
          {badge != null && badge > 0 ? (
            <View style={[styles.badge, { backgroundColor: theme.coral }]} />
          ) : null}
        </View>
        <Text
          style={[
            styles.label,
            { color: isFocused ? theme.primaryText : colors.iconInactive },
          ]}
          numberOfLines={1}
        >
          {label}
        </Text>
      </Animated.View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  item: {
    minHeight: sidebarNavTokens.itemHeight,
    borderRadius: layout.radius.md,
    marginHorizontal: layout.space.xs,
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: layout.space.md,
    paddingHorizontal: layout.space.md,
    paddingVertical: layout.space.sm,
  },
  iconBox: {
    width: sidebarNavTokens.iconBox,
    height: sidebarNavTokens.iconBox,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...typography.bodyMedium,
    flex: 1,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 7,
    height: 7,
    borderRadius: layout.radius.sm,
  },
});
