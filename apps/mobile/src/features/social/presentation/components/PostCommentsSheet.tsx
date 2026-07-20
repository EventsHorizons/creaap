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
import { AppModal } from '@design-system/components/AppModal';
import Animated from 'react-native-reanimated';
import { useModalEntering } from '@design-system/a11y/entering-motion';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, hairlineWidth, layout } from '@design-system/theme';
import { pointerEventsBoxNone } from '@design-system/theme/pointer-events';
import type { ColorPalette } from '@design-system/theme/palettes';
import { IconButton } from '@design-system/components/IconButton';
import { AppIcon, TabIcons } from '@design-system/icons';
import { usePostComments, useAddComment } from '@features/profile/infrastructure/queries/useSocial';
import { fireInteractionHaptic } from '@features/social/domain/interaction-rules';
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
  const modalEntering = useModalEntering();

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
        <Animated.View entering={modalEntering.backdrop} style={styles.backdrop} />
      </TouchableWithoutFeedback>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={[styles.keyboardWrap, pointerEventsBoxNone]}
      >
        <Animated.View entering={modalEntering.sheet} style={styles.sheet}>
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
      backgroundColor: colors.bg.overlay,
    },
    keyboardWrap: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    sheet: {
      maxHeight: '78%',
      borderTopLeftRadius: layout.radius.md,
      borderTopRightRadius: layout.radius.md,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      paddingBottom: layout.space.lg,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      padding: layout.space.lg,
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
    listContent: { paddingVertical: layout.space.sm },
    loader: { padding: layout.space.lg },
    empty: {
      ...typography.body,
      color: colors.text.secondary,
      textAlign: 'center',
      padding: layout.space['2xl'],
    },
    commentRow: {
      flexDirection: 'row',
      gap: layout.space.md,
      paddingHorizontal: layout.space.lg,
      paddingVertical: layout.space.sm,
    },
    avatar: { width: 36, height: 36, borderRadius: 18 },
    avatarPh: { backgroundColor: colors.border.subtle },
    commentBody: { flex: 1 },
    commentHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.sm,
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
      gap: layout.space.sm,
      paddingHorizontal: layout.space.lg,
      paddingTop: layout.space.md,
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
      paddingHorizontal: layout.space.md,
      paddingVertical: layout.space.sm,
      borderRadius: layout.radius.md,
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
