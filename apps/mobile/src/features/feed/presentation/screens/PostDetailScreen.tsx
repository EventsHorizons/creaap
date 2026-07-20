import { useMemo, useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, ScreenHeader } from '@design-system/components/ScreenHeader';
import { RequireAuth } from '@features/authentication/presentation/components/RequireAuth';
import { LoadingSkeleton } from '@design-system/components/LoadingSkeleton';
import { EmptyState } from '@design-system/components/EmptyState';
import { SkillTags } from '@design-system/components/SkillTags';
import { ContentActionBar } from '@features/social/presentation/components/interactions/ContentActionBar';
import { PostCommentsSheet } from '@features/social/presentation/components/PostCommentsSheet';
import { usePost, useLikePost, useSavePost } from '@features/feed/infrastructure/queries/useFeed';
import { fireInteractionHaptic } from '@features/social/domain/interaction-rules';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { useSafeGoBack } from '@core/navigation/safe-go-back';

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
    setSaved(next);
    savePost.mutate({ postId: post.id, save: next }, { onError: () => setSaved(prev) });
  }, [post, saved, savePost]);

  if (isLoading) {
    return (
      <Screen edges={['top', 'bottom']}>
        <ScreenHeader title="Publicaci+¦n" showBack backFallback="/(tabs)/feed" />
        <LoadingSkeleton variant="card" />
      </Screen>
    );
  }

  if (isError || !post) {
    return (
      <Screen edges={['top', 'bottom']}>
        <ScreenHeader title="Publicaci+¦n" showBack backFallback="/(tabs)/feed" />
        <EmptyState
          title="No encontrada"
          description="Esta publicaci+¦n no existe o ya no est+í disponible."
          actionLabel="Volver"
          onAction={safeBack}
        />
      </Screen>
    );
  }

  return (
    <Screen edges={['top', 'bottom']} style={styles.screen}>
      <ScreenHeader title={post.title ?? 'Publicaci+¦n'} showBack backFallback="/(tabs)/feed" />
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
          shareMessage={post.title ? `${post.title} -+ Creaap` : 'Mira esto en Creaap'}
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
    scroll: { paddingBottom: layout.space['2xl'] },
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
      paddingTop: layout.space.sm,
      lineHeight: 22,
    },
    tags: { paddingHorizontal: layout.space.lg, paddingTop: layout.space.md },
  });
}
