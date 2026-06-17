import { useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, layout, hairlineWidth } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { SkillTags } from '@/components/ui/SkillTags';
import { MatchReasonHint } from '@/components/discover/MatchReasonHint';
import { fireInteractionHaptic } from '@/interactions/interactionRules';
import { ContentActionBar } from '@/components/interactions/ContentActionBar';
import { useLikePost, useSavePost } from '@/hooks/useFeed';
import { useOptimisticToggle } from '@/hooks/useOptimisticToggle';
import type { FeedPost } from '@creaap/types';

export interface FeedCardProps {
  item: FeedPost;
  onAuthor: () => void;
  onComment: () => void;
  onOpenPost?: () => void;
}

export function FeedCard({ item, onAuthor, onComment, onOpenPost }: FeedCardProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const likePost = useLikePost();
  const savePost = useSavePost();

  const { active: liked, toggle: toggleLike } = useOptimisticToggle({
    initial: item.isLiked,
    onToggle: (next) =>
      new Promise<void>((resolve, reject) => {
        likePost.mutate({ postId: item.id, like: next }, { onSuccess: () => resolve(), onError: reject });
      }),
  });

  const { active: saved, toggle: toggleSave } = useOptimisticToggle({
    initial: item.isSaved,
    onToggle: (next) =>
      new Promise<void>((resolve, reject) => {
        savePost.mutate({ postId: item.id, save: next }, { onSuccess: () => resolve(), onError: reject });
      }),
  });

  const handleLike = useCallback(async () => {
    await fireInteractionHaptic('like');
    await toggleLike();
  }, [toggleLike]);

  const handleSave = useCallback(async () => {
    await fireInteractionHaptic('save');
    await toggleSave();
  }, [toggleSave]);

  const body = (
    <>
      <Pressable style={styles.authorRow} onPress={onAuthor}>
        {item.author?.avatarUrl ? (
          <Image source={{ uri: item.author.avatarUrl }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarPh]} />
        )}
        <View>
          <Text style={styles.authorName}>{item.author?.displayName ?? 'Creativo'}</Text>
          <Text style={styles.authorMeta}>{item.author?.disciplines[0] ?? ''}</Text>
        </View>
      </Pressable>

      {item.mediaUrl ? (
        <Pressable onPress={onOpenPost} disabled={!onOpenPost}>
          <Image source={{ uri: item.mediaUrl }} style={styles.media} resizeMode="cover" />
        </Pressable>
      ) : null}

      {item.title ? <Text style={styles.postTitle}>{item.title}</Text> : null}
      {item.body ? (
        <Text style={styles.postBody} numberOfLines={3}>
          {item.body}
        </Text>
      ) : null}

      {item.tags.length > 0 ? (
        <View style={styles.tags}>
          <SkillTags tags={item.tags} />
        </View>
      ) : null}

      {item.matchReasons && item.matchReasons.length > 0 ? (
        <View style={styles.reasonHint}>
          <MatchReasonHint reasons={item.matchReasons} />
        </View>
      ) : null}

      <View style={styles.actions} pointerEvents="box-none">
        <ContentActionBar
          actions={['like', 'comment', 'share', 'save']}
          states={{ like: liked, save: saved }}
          onLike={handleLike}
          onComment={onComment}
          onSave={handleSave}
          shareMessage={item.title ? `${item.title} · Creaap` : 'Mira esto en Creaap'}
          shareUrl={`https://creaap.app/post/${item.id}`}
        />
      </View>
    </>
  );

  return <View style={styles.card}>{body}</View>;
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    card: {
      backgroundColor: colors.bg.elevated,
      borderRadius: layout.radius.media,
      overflow: 'hidden',
      marginBottom: layout.space.lg,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    authorRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
      paddingHorizontal: layout.space.lg,
      paddingTop: layout.space.lg,
      paddingBottom: layout.space.sm,
    },
    avatar: { width: 36, height: 36, borderRadius: layout.radius.sm },
    avatarPh: { backgroundColor: colors.border.subtle },
    authorName: {
      ...typography.bodyMedium,
      fontSize: 14,
      letterSpacing: -0.1,
      color: colors.text.primary,
    },
    authorMeta: {
      ...typography.mono,
      fontSize: 11,
      color: colors.text.secondary,
      textTransform: 'lowercase',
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
      paddingTop: spacing.xs,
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
