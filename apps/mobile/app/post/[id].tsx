import { useMemo, useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, ScreenHeader } from '@/components/ui/ScreenHeader';
import { RequireAuth } from '@/components/auth/RequireAuth';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { SkillTags } from '@/components/ui/SkillTags';
import { ContentActionBar } from '@/components/interactions/ContentActionBar';
import { PostCommentsSheet } from '@/components/social/PostCommentsSheet';
import { usePost, useLikePost, useSavePost } from '@/hooks/useFeed';
import { fireInteractionHaptic } from '@/interactions/interactionRules';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, layout } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { useSafeGoBack } from '@/navigation/safeGoBack';

function PostDetailContent() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const safeBack = useSafeGoBack('/(tabs)/feed');
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { data: post, isLoading, isError } = usePost(id);
  const likePost = useLikePost();
  const savePost = useSavePost();
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);

  useEffect(() => {
    if (!post) return;
    setLiked(post.isLiked);
    setSaved(post.isSaved);
  }, [post]);

  const handleLike = useCallback(async () => {
    if (!post) return;
    const prev = liked;
    const next = !prev;
    await fireInteractionHaptic('like');
    setLiked(next);
    likePost.mutate({ postId: post.id, like: next }, { onError: () => setLiked(prev) });
  }, [post, liked, likePost]);

  const handleSave = useCallback(async () => {
    if (!post) return;
    const prev = saved;
    const next = !prev;
    await fireInteractionHaptic('save');
    setSaved(next);
    savePost.mutate({ postId: post.id, save: next }, { onError: () => setSaved(prev) });
  }, [post, saved, savePost]);

  if (isLoading) {
    return (
      <Screen edges={['top', 'bottom']}>
        <ScreenHeader title="Publicación" showBack backFallback="/(tabs)/feed" />
        <LoadingSkeleton variant="card" />
      </Screen>
    );
  }

  if (isError || !post) {
    return (
      <Screen edges={['top', 'bottom']}>
        <ScreenHeader title="Publicación" showBack backFallback="/(tabs)/feed" />
        <EmptyState
          title="No encontrada"
          description="Esta publicación no existe o ya no está disponible."
          actionLabel="Volver"
          onAction={safeBack}
        />
      </Screen>
    );
  }

  return (
    <Screen edges={['top', 'bottom']} style={styles.screen}>
      <ScreenHeader title={post.title ?? 'Publicación'} showBack backFallback="/(tabs)/feed" />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Pressable
          style={styles.authorRow}
          onPress={() => post.author && router.push(`/profile/${post.author.username}`)}
        >
          {post.author?.avatarUrl ? (
            <Image source={{ uri: post.author.avatarUrl }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarPh]} />
          )}
          <View>
            <Text style={styles.authorName}>{post.author?.displayName ?? 'Creativo'}</Text>
            <Text style={styles.authorMeta}>@{post.author?.username}</Text>
          </View>
        </Pressable>

        {post.mediaUrl ? (
          <Image source={{ uri: post.mediaUrl }} style={styles.media} resizeMode="cover" />
        ) : null}

        {post.title ? <Text style={styles.title}>{post.title}</Text> : null}
        {post.body ? <Text style={styles.body}>{post.body}</Text> : null}
        {post.tags.length > 0 ? (
          <View style={styles.tags}>
            <SkillTags tags={post.tags} />
          </View>
        ) : null}

        <ContentActionBar
          actions={['like', 'comment', 'share', 'save']}
          states={{ like: liked, save: saved }}
          onLike={handleLike}
          onComment={() => setCommentsOpen(true)}
          onSave={handleSave}
          shareMessage={post.title ? `${post.title} · Creaap` : 'Mira esto en Creaap'}
          shareUrl={`https://creaap.app/post/${post.id}`}
        />
      </ScrollView>

      <PostCommentsSheet
        visible={commentsOpen}
        postId={post.id}
        postTitle={post.title}
        onClose={() => setCommentsOpen(false)}
      />
    </Screen>
  );
}

export default function PostScreen() {
  return (
    <RequireAuth>
      <PostDetailContent />
    </RequireAuth>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    screen: { flex: 1 },
    scroll: { paddingBottom: spacing['2xl'] },
    authorRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
      padding: layout.space.lg,
    },
    avatar: { width: 40, height: 40, borderRadius: layout.radius.sm },
    avatarPh: { backgroundColor: colors.border.subtle },
    authorName: { ...typography.bodyMedium, color: colors.text.primary },
    authorMeta: { ...typography.caption, color: colors.text.secondary },
    media: { width: '100%', height: 280, backgroundColor: colors.bg.muted },
    title: {
      ...typography.section,
      color: colors.text.primary,
      paddingHorizontal: layout.space.lg,
      paddingTop: layout.space.md,
    },
    body: {
      ...typography.body,
      color: colors.text.secondary,
      paddingHorizontal: layout.space.lg,
      paddingTop: spacing.sm,
      lineHeight: 22,
    },
    tags: { paddingHorizontal: layout.space.lg, paddingTop: layout.space.md },
  });
}
