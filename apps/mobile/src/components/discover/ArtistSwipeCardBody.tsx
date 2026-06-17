import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  Platform,
  StyleSheet as RNStyleSheet,
  type ViewStyle,
  type StyleProp,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';
import Animated from 'react-native-reanimated';
import type { DiscoverCard } from '@creaap/types';
import { useTheme } from '@/theme/ThemeContext';
import { layout, fonts, iconButtonSizes } from '@/theme';
import type { SemanticTheme } from '@/theme/palettes';
import { CreativeActionButton } from '@/components/ui/CreativeActionButton';
import { SkillTags } from '@/components/ui/SkillTags';
import { INTERACTION_RULES } from '@/interactions/interactionRules';
import { SWIPE_CARD_WIDTH } from './artistSwipeCardShared';

const ACTION_SIZE = iconButtonSizes.md;
const WEB_ACTION_ATTRS = { 'data-creaap-card-action': 'true' } as Record<string, string>;
const WEB_IDENTITY_ATTRS = { 'data-creaap-card-identity': 'true' } as Record<string, string>;

export interface ArtistSwipeCardBodyProps {
  card: DiscoverCard;
  onTap: () => void;
  onLongPress: () => void;
  onFollow: () => void;
  onSave: () => void;
  onCollaborate: () => void;
  onShare: () => void;
  isSaved?: boolean;
  isFollowing?: boolean;
  media: React.ReactNode;
  shellStyle?: StyleProp<ViewStyle>;
  likeEdgeStyle?: StyleProp<ViewStyle>;
  inspireEdgeStyle?: StyleProp<ViewStyle>;
  pointerProps?: Record<string, unknown>;
  pointerStyle?: ViewStyle;
}

export function ArtistSwipeCardBody({
  card,
  onTap,
  onLongPress,
  onFollow,
  onSave,
  onCollaborate,
  onShare,
  isSaved = false,
  isFollowing = false,
  media,
  shellStyle,
  likeEdgeStyle,
  inspireEdgeStyle,
  pointerProps,
  pointerStyle,
}: ArtistSwipeCardBodyProps) {
  const { theme, isDark } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const likeRgb = isDark ? '255, 113, 96' : '255, 107, 91';
  const inspireRgb = isDark ? '139, 116, 255' : '123, 97, 255';
  const primaryDiscipline = card.disciplines[0]?.toLowerCase() ?? 'creative';
  const tagList = card.tags.length > 0 ? card.tags : card.disciplines.slice(1);
  const nativeActionGesture = useMemo(() => Gesture.Native(), []);

  const mediaContent = (
    <>
      {media}

      <LinearGradient
        colors={['transparent', 'rgba(8, 8, 10, 0.45)', 'rgba(8, 8, 10, 0.88)']}
        locations={[0.5, 0.78, 1]}
        style={styles.mediaFade}
        pointerEvents="none"
      />

      <Animated.View
        pointerEvents="none"
        style={[
          styles.swipeEdge,
          styles.swipeEdgeRight,
          { backgroundColor: `rgba(${likeRgb}, 0.92)` },
          likeEdgeStyle,
        ]}
      >
        <Text style={styles.swipeHint}>{INTERACTION_RULES.swipe_right.label}</Text>
      </Animated.View>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.swipeEdge,
          styles.swipeEdgeLeft,
          { backgroundColor: `rgba(${inspireRgb}, 0.88)` },
          inspireEdgeStyle,
        ]}
      >
        <Text style={styles.swipeHint}>{INTERACTION_RULES.swipe_left.label}</Text>
      </Animated.View>
    </>
  );

  return (
    <Animated.View style={[styles.cardShell, shellStyle]}>
      {Platform.OS === 'web' ? (
        <View
          style={[styles.mediaStage, pointerStyle]}
          {...pointerProps}
        >
          {mediaContent}
        </View>
      ) : (
        <Pressable
          style={styles.mediaStage}
          onPress={onTap}
          onLongPress={onLongPress}
          accessibilityRole="button"
          accessibilityLabel={`Ver perfil de ${card.displayName}`}
        >
          {mediaContent}
        </Pressable>
      )}

      <View style={styles.bottomOverlay} pointerEvents="box-none">
        <Pressable
          style={styles.identityBlock}
          onPress={onTap}
          accessibilityRole="button"
          {...(Platform.OS === 'web' ? WEB_IDENTITY_ATTRS : {})}
          accessibilityLabel={`Ver perfil de ${card.displayName}`}
        >
          <View style={styles.identityRow}>
            {card.avatarUrl ? (
              <Image source={{ uri: card.avatarUrl }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, styles.avatarFallback]} />
            )}
            <View style={styles.identityText}>
              <Text style={styles.artistName} numberOfLines={1}>
                {card.displayName}
              </Text>
              <Text style={styles.discipline} numberOfLines={1}>
                {primaryDiscipline}
              </Text>
            </View>
          </View>

          {card.bio ? (
            <Text style={styles.bio} numberOfLines={3}>
              {card.bio}
            </Text>
          ) : null}

          {tagList.length > 0 ? <SkillTags tags={tagList} maxVisible={3} inverted /> : null}
        </Pressable>

        <GestureDetector gesture={nativeActionGesture}>
          <View
            style={styles.actionRail}
            {...(Platform.OS === 'web' ? WEB_ACTION_ATTRS : {})}
          >
            <CreativeActionButton
              action="follow"
              variant="overlay"
              size={ACTION_SIZE}
              active={isFollowing}
              onPress={onFollow}
            />
            <CreativeActionButton
              action="save"
              variant="overlay"
              size={ACTION_SIZE}
              active={isSaved}
              onPress={onSave}
            />
            <CreativeActionButton
              action="collaborate"
              variant="overlay"
              size={ACTION_SIZE}
              onPress={onCollaborate}
            />
            <CreativeActionButton
              action="share"
              variant="overlay"
              size={ACTION_SIZE}
              onPress={onShare}
            />
          </View>
        </GestureDetector>
      </View>
    </Animated.View>
  );
}

function createStyles(theme: SemanticTheme) {
  return StyleSheet.create({
    cardShell: {
      flex: 1,
      width: SWIPE_CARD_WIDTH,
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
      color: 'rgba(255,255,255,0.85)',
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
    identityBlock: {
      flex: 1,
      gap: layout.space.sm,
      paddingBottom: 2,
    },
    identityRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.sm,
    },
    avatar: {
      width: 36,
      height: 36,
      borderRadius: layout.radius.sm,
      backgroundColor: 'rgba(255,255,255,0.12)',
    },
    avatarFallback: {
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.18)',
    },
    identityText: {
      flex: 1,
      gap: 2,
    },
    artistName: {
      fontFamily: fonts.sansSemiBold,
      fontSize: 20,
      lineHeight: 24,
      letterSpacing: -0.45,
      color: '#F6F2EC',
    },
    discipline: {
      fontFamily: fonts.monoMedium,
      fontSize: 11,
      lineHeight: 14,
      letterSpacing: 0.45,
      color: 'rgba(246, 242, 236, 0.65)',
      textTransform: 'lowercase',
    },
    bio: {
      fontFamily: fonts.sansRegular,
      fontSize: 13,
      lineHeight: 19,
      letterSpacing: -0.05,
      color: 'rgba(246, 242, 236, 0.75)',
    },
    actionRail: {
      alignItems: 'center',
      gap: layout.space.sm,
      paddingBottom: 2,
    },
  });
}

export function createCardMediaStyles(theme: SemanticTheme) {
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
