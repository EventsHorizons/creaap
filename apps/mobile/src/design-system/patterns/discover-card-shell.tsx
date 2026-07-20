import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Platform,
  StyleSheet as RNStyleSheet,
  type ViewStyle,
  type StyleProp,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated from 'react-native-reanimated';
import { useTheme } from '@design-system/theme/ThemeContext';
import { layout, fonts } from '@design-system/theme';
import { pointerEventsNone, pointerEventsBoxNone } from '@design-system/theme/pointer-events';
import type { SemanticTheme } from '@design-system/theme/palettes';
import { mediaFadeGradient, mediaOverlay, swipeEdgeColor } from './overlay-tokens';

export interface DiscoverCardShellProps {
  width: number;
  onTap?: () => void;
  onLongPress?: () => void;
  accessibilityLabel: string;
  media: React.ReactNode;
  likeEdgeLabel: string;
  inspireEdgeLabel: string;
  bottomContent: React.ReactNode;
  shellStyle?: StyleProp<ViewStyle>;
  likeEdgeStyle?: StyleProp<ViewStyle>;
  inspireEdgeStyle?: StyleProp<ViewStyle>;
  pointerProps?: Record<string, unknown>;
  pointerStyle?: ViewStyle;
}

/** Full-bleed discover swipe card shell — media fade, swipe edges, bottom overlay */
export function DiscoverCardShell({
  width,
  onTap,
  onLongPress,
  accessibilityLabel,
  media,
  likeEdgeLabel,
  inspireEdgeLabel,
  bottomContent,
  shellStyle,
  likeEdgeStyle,
  inspireEdgeStyle,
  pointerProps,
  pointerStyle,
}: DiscoverCardShellProps) {
  const { theme, isDark } = useTheme();
  const styles = useMemo(() => createStyles(theme, width), [theme, width]);

  const mediaContent = (
    <>
      {media}

      <LinearGradient
        colors={[...mediaFadeGradient.discover]}
        locations={[...mediaFadeGradient.discoverLocations]}
        style={[styles.mediaFade, pointerEventsNone]}
      />

      <Animated.View
        style={[
          styles.swipeEdge,
          styles.swipeEdgeRight,
          { backgroundColor: swipeEdgeColor('like', isDark) },
          likeEdgeStyle,
          pointerEventsNone,
        ]}
      >
        <Text style={styles.swipeHint}>{likeEdgeLabel}</Text>
      </Animated.View>
      <Animated.View
        style={[
          styles.swipeEdge,
          styles.swipeEdgeLeft,
          { backgroundColor: swipeEdgeColor('inspire', isDark) },
          inspireEdgeStyle,
          pointerEventsNone,
        ]}
      >
        <Text style={styles.swipeHint}>{inspireEdgeLabel}</Text>
      </Animated.View>
    </>
  );

  return (
    <Animated.View style={[styles.cardShell, shellStyle]}>
      {Platform.OS === 'web' ? (
        <View style={[styles.mediaStage, pointerStyle]} {...pointerProps}>
          {mediaContent}
        </View>
      ) : (
        <Pressable
          style={styles.mediaStage}
          onPress={onTap}
          onLongPress={onLongPress}
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel}
        >
          {mediaContent}
        </Pressable>
      )}

      <View style={[styles.bottomOverlay, pointerEventsBoxNone]}>{bottomContent}</View>
    </Animated.View>
  );
}

export function createDiscoverCardMediaStyles(theme: SemanticTheme) {
  return StyleSheet.create({
    media: {
      width: '100%',
      height: '100%',
    },
    mediaEmpty: {
      backgroundColor: theme.cardSurface,
    },
  });
}

function createStyles(theme: SemanticTheme, width: number) {
  return StyleSheet.create({
    cardShell: {
      flex: 1,
      width,
      backgroundColor: theme.background,
      overflow: 'hidden',
    },
    mediaStage: {
      ...RNStyleSheet.absoluteFillObject,
    },
    mediaFade: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: '48%',
    },
    swipeEdge: {
      position: 'absolute',
      top: '18%',
      bottom: '22%',
      minWidth: 2,
      borderRadius: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 4,
    },
    swipeHint: {
      position: 'absolute',
      fontFamily: fonts.mono,
      fontSize: 9,
      letterSpacing: 0.8,
      color: mediaOverlay.hintText,
      transform: [{ rotate: '-90deg' }],
    },
    swipeEdgeRight: { right: 0 },
    swipeEdgeLeft: { left: 0 },
    bottomOverlay: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      flexDirection: 'row',
      alignItems: 'flex-end',
      paddingHorizontal: layout.space.md,
      paddingBottom: layout.space.lg,
      gap: layout.space.md,
    },
  });
}
