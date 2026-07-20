import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, layout } from '@design-system/theme';
import { pointerEventsBoxNone } from '@design-system/theme/pointer-events';
import type { ColorPalette } from '@design-system/theme/palettes';
import type { MatchReason } from '@creaap/types';
import { SkillTags } from '@design-system/components/SkillTags';
import { AuthorRow } from './author-row';
import { MediaCardFrame } from './media-card-frame';
import { MatchReasonHint } from './match-reason-hint';

export interface FeedCardPatternProps {
  displayName: string;
  authorMeta?: string;
  avatarUrl?: string | null;
  mediaUri?: string | null;
  title?: string | null;
  body?: string | null;
  tags?: string[];
  matchReasons?: MatchReason[];
  actions?: React.ReactNode;
  onAuthorPress?: () => void;
  onMediaPress?: () => void;
}

/** Presentational feed post card — feature layer supplies interaction hooks */
export function FeedCardPattern({
  displayName,
  authorMeta,
  avatarUrl,
  mediaUri,
  title,
  body,
  tags = [],
  matchReasons,
  actions,
  onAuthorPress,
  onMediaPress,
}: FeedCardPatternProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <MediaCardFrame>
      <View style={styles.authorSection}>
        <AuthorRow
          displayName={displayName}
          meta={authorMeta}
          avatarUrl={avatarUrl}
          onPress={onAuthorPress}
        />
      </View>

      {mediaUri ? (
        <Pressable onPress={onMediaPress} disabled={!onMediaPress}>
          <Image source={{ uri: mediaUri }} style={styles.media} resizeMode="cover" />
        </Pressable>
      ) : null}

      {title ? <Text style={styles.postTitle}>{title}</Text> : null}
      {body ? (
        <Text style={styles.postBody} numberOfLines={3}>
          {body}
        </Text>
      ) : null}

      {tags.length > 0 ? (
        <View style={styles.tags}>
          <SkillTags tags={tags} />
        </View>
      ) : null}

      {matchReasons && matchReasons.length > 0 ? (
        <View style={styles.reasonHint}>
          <MatchReasonHint reasons={matchReasons} />
        </View>
      ) : null}

      {actions ? <View style={[styles.actions, pointerEventsBoxNone]}>{actions}</View> : null}
    </MediaCardFrame>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    authorSection: {
      paddingHorizontal: layout.space.lg,
      paddingTop: layout.space.lg,
      paddingBottom: layout.space.sm,
    },
    media: { width: '100%', height: 240, backgroundColor: colors.bg.muted },
    postTitle: {
      ...typography.section,
      color: colors.text.primary,
      paddingHorizontal: layout.space.lg,
      paddingTop: layout.space.md,
    },
    postBody: {
      ...typography.body,
      fontSize: 14,
      lineHeight: 21,
      color: colors.text.secondary,
      paddingHorizontal: layout.space.lg,
      paddingTop: layout.space.xs,
    },
    tags: { paddingHorizontal: layout.space.lg, paddingTop: layout.space.sm },
    reasonHint: { paddingHorizontal: layout.space.lg, paddingTop: layout.space.sm },
    actions: {
      flexDirection: 'row',
      paddingHorizontal: layout.space.lg,
      paddingVertical: layout.space.md,
    },
  });
}
