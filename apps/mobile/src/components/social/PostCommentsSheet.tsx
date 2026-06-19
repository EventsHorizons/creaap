import React, { useMemo, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Pressable,
  TextInput,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
} from 'react-native';
import { useRouter } from 'expo-router';
import { AppModal } from '@/components/ui/AppModal';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, hairlineWidth } from '@/theme';
import { pointerEventsBoxNone } from '@/theme/pointer-events';
import type { ColorPalette } from '@/theme/palettes';
import { IconButton } from '@/components/ui/IconButton';
import { AppIcon, TabIcons } from '@/components/ui/Icon';
import { usePostComments, useAddComment } from '@/hooks/useSocial';
import { fireInteractionHaptic } from '@/interactions/interactionRules';
import type { PostComment } from '@creaap/types';

interface PostCommentsSheetProps {
  visible: boolean;
  postId: string | null;
  postTitle?: string | null;
  onClose: () => void;
}

function formatRelativeTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60_000);
  if (mins < 1) return 'ahora';
  if (mins < 60) return `${mins}m`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  return `${days}d`;
}

export function PostCommentsSheet({ visible, postId, postTitle, onClose }: PostCommentsSheetProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const router = useRouter();
  const [draft, setDraft] = useState('');
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = usePostComments(
    postId ?? '',
    visible && !!postId,
  );
  const addComment = useAddComment();

  const comments = data?.pages.flatMap((p) => p.data) ?? [];

  const handleSubmit = useCallback(() => {
    const body = draft.trim();
    if (!postId || !body || addComment.isPending) return;
    void fireInteractionHaptic('comment');
    addComment.mutate(
      { postId, body },
      {
        onSuccess: () => setDraft(''),
      },
    );
  }, [draft, postId, addComment]);

  const openProfile = useCallback(
    (uname?: string) => {
      if (!uname) return;
      onClose();
      router.push(`/profile/${uname}`);
    },
    [onClose, router],
  );

  const renderItem = useCallback(
    ({ item }: { item: PostComment }) => (
      <Pressable style={styles.commentRow} onPress={() => openProfile(item.author?.username)}>
        {item.author?.avatarUrl ? (
          <Image source={{ uri: item.author.avatarUrl }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarPh]} />
        )}
        <View style={styles.commentBody}>
          <View style={styles.commentHeader}>
            <Text style={styles.authorName}>{item.author?.displayName ?? 'Creativo'}</Text>
            <Text style={styles.time}>{formatRelativeTime(item.createdAt)}</Text>
          </View>
          <Text style={styles.commentText}>{item.body}</Text>
        </View>
      </Pressable>
    ),
    [openProfile, styles],
  );

  if (!postId) return null;

  return (
    <AppModal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View entering={FadeIn.duration(180)} style={styles.backdrop} />
      </TouchableWithoutFeedback>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={[styles.keyboardWrap, pointerEventsBoxNone]}
      >
        <Animated.View entering={SlideInDown.duration(240)} style={styles.sheet}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Comentarios</Text>
              {postTitle ? (
                <Text style={styles.subtitle} numberOfLines={1}>
                  {postTitle}
                </Text>
              ) : null}
            </View>
            <IconButton onPress={onClose} accessibilityLabel="Cerrar">
              <AppIcon name={TabIcons.close} size={18} />
            </IconButton>
          </View>

          {isLoading ? (
            <ActivityIndicator style={styles.loader} color={colors.text.secondary} />
          ) : comments.length === 0 ? (
            <Text style={styles.empty}>Sé el primero en comentar.</Text>
          ) : (
            <FlatList
              data={comments}
              keyExtractor={(item) => item.id}
              renderItem={renderItem}
              style={styles.list}
              contentContainerStyle={styles.listContent}
              onEndReached={() => hasNextPage && fetchNextPage()}
              onEndReachedThreshold={0.4}
              ListFooterComponent={
                isFetchingNextPage ? (
                  <ActivityIndicator style={styles.loader} color={colors.text.secondary} />
                ) : null
              }
            />
          )}

          <View style={styles.composer}>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder="Escribe un comentario…"
              placeholderTextColor={colors.text.tertiary}
              style={styles.input}
              multiline
              maxLength={500}
              returnKeyType="send"
              onSubmitEditing={handleSubmit}
            />
            <Pressable
              onPress={handleSubmit}
              disabled={!draft.trim() || addComment.isPending}
              style={[styles.sendBtn, !draft.trim() && styles.sendBtnDisabled]}
              accessibilityRole="button"
              accessibilityLabel="Enviar comentario"
            >
              {addComment.isPending ? (
                <ActivityIndicator size="small" color={colors.text.inverse} />
              ) : (
                <AppIcon name="send" size={16} color={colors.text.inverse} />
              )}
            </Pressable>
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </AppModal>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.45)',
    },
    keyboardWrap: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    sheet: {
      maxHeight: '78%',
      borderTopLeftRadius: radius['2xl'],
      borderTopRightRadius: radius['2xl'],
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      paddingBottom: spacing.lg,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      padding: spacing.lg,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    title: {
      ...typography.h3,
      color: colors.text.primary,
    },
    subtitle: {
      ...typography.caption,
      color: colors.text.secondary,
      marginTop: 2,
      maxWidth: 260,
    },
    list: { flexGrow: 0 },
    listContent: { paddingVertical: spacing.sm },
    loader: { padding: spacing.lg },
    empty: {
      ...typography.body,
      color: colors.text.secondary,
      textAlign: 'center',
      padding: spacing['2xl'],
    },
    commentRow: {
      flexDirection: 'row',
      gap: spacing.md,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
    },
    avatar: { width: 36, height: 36, borderRadius: 18 },
    avatarPh: { backgroundColor: colors.border.subtle },
    commentBody: { flex: 1 },
    commentHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    authorName: {
      ...typography.bodyMedium,
      fontSize: 14,
      color: colors.text.primary,
    },
    time: {
      ...typography.caption,
      color: colors.text.tertiary,
    },
    commentText: {
      ...typography.body,
      fontSize: 14,
      color: colors.text.secondary,
      marginTop: 2,
      lineHeight: 20,
    },
    composer: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: spacing.sm,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
      borderTopWidth: hairlineWidth,
      borderTopColor: colors.border.subtle,
    },
    input: {
      flex: 1,
      minHeight: 40,
      maxHeight: 96,
      ...typography.body,
      fontSize: 14,
      color: colors.text.primary,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: radius.lg,
      backgroundColor: colors.bg.primary,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    sendBtn: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.text.primary,
    },
    sendBtnDisabled: { opacity: 0.4 },
  });
}
