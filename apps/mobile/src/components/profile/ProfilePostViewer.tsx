import React, { useMemo, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  ScrollView,
  TouchableWithoutFeedback,
  Dimensions,
} from 'react-native';
import { AppModal } from '@/components/ui/AppModal';
import Animated, { FadeIn, SlideInUp } from 'react-native-reanimated';
import { Video, ResizeMode } from 'expo-av';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, hairlineWidth, fonts } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { IconButton } from '@/components/ui/IconButton';
import { AppIcon, TabIcons } from '@/components/ui/Icon';
import { ProfilePostActionBar } from './ProfilePostActionBar';
import { PostCommentsSheet } from '@/components/social/PostCommentsSheet';
import type { ProfileGalleryItem } from './ProfileContentTabs';

const { height: WINDOW_HEIGHT } = Dimensions.get('window');

interface ProfilePostViewerProps {
  item: ProfileGalleryItem | null;
  visible: boolean;
  onClose: () => void;
  onSave?: (item: ProfileGalleryItem) => void;
  onCollaborate?: () => void;
  saved?: boolean;
  isOwnProfile?: boolean;
  onEdit?: (item: ProfileGalleryItem) => void;
  onDelete?: (item: ProfileGalleryItem) => void;
}

export function ProfilePostViewer({
  item,
  visible,
  onClose,
  onSave,
  onCollaborate,
  saved,
  isOwnProfile,
  onEdit,
  onDelete,
}: ProfilePostViewerProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors, insets.bottom), [colors, insets.bottom]);
  const [commentsOpen, setCommentsOpen] = useState(false);

  const openComments = useCallback(() => setCommentsOpen(true), []);
  const closeComments = useCallback(() => setCommentsOpen(false), []);

  if (!item) return null;

  const mediaUri = item.uri;

  return (
    <AppModal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View entering={FadeIn.duration(180)} style={styles.backdrop} />
      </TouchableWithoutFeedback>

      <Animated.View entering={SlideInUp.duration(260)} style={styles.sheet}>
        <View style={styles.header}>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {item.title ?? 'Publicación'}
          </Text>
          {isOwnProfile && item.postId ? (
            <View style={styles.ownerActions}>
              <Pressable onPress={() => onEdit?.(item)} hitSlop={8} accessibilityLabel="Editar">
                <Text style={styles.ownerBtn}>Editar</Text>
              </Pressable>
              <Pressable onPress={() => onDelete?.(item)} hitSlop={8} accessibilityLabel="Eliminar">
                <Text style={[styles.ownerBtn, styles.ownerBtnDanger]}>Eliminar</Text>
              </Pressable>
            </View>
          ) : null}
          <IconButton onPress={onClose} accessibilityLabel="Cerrar">
            <AppIcon name={TabIcons.close} size={18} />
          </IconButton>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces={false}
          contentContainerStyle={styles.scroll}
        >
          <View style={styles.mediaWrap}>
            {mediaUri ? (
              item.isVideo ? (
                <Video
                  source={{ uri: mediaUri }}
                  style={styles.media}
                  resizeMode={ResizeMode.CONTAIN}
                  useNativeControls
                  isLooping
                />
              ) : (
                <Image source={{ uri: mediaUri }} style={styles.media} resizeMode="contain" />
              )
            ) : (
              <View style={[styles.media, styles.mediaEmpty]}>
                <AppIcon name={TabIcons.image} size={32} color={colors.text.tertiary} />
              </View>
            )}
          </View>

          {item.body ? (
            <Text style={styles.body}>{item.body}</Text>
          ) : null}

          {item.tags.length > 0 ? (
            <View style={styles.tags}>
              {item.tags.slice(0, 6).map((tag) => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          ) : null}
        </ScrollView>

        <ProfilePostActionBar
          postId={item.postId}
          title={item.title}
          onSave={isOwnProfile ? undefined : () => onSave?.(item)}
          onCollaborate={isOwnProfile ? undefined : onCollaborate}
          onComment={openComments}
          saved={saved}
        />
      </Animated.View>

      <PostCommentsSheet
        visible={commentsOpen}
        postId={item.postId ?? null}
        postTitle={item.title}
        onClose={closeComments}
      />
    </AppModal>
  );
}

function createStyles(colors: ColorPalette, bottomInset: number) {
  const mediaHeight = Math.min(WINDOW_HEIGHT * 0.52, 420);

  return StyleSheet.create({
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.48)',
    },
    sheet: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      maxHeight: WINDOW_HEIGHT * 0.92,
      borderTopLeftRadius: radius['2xl'],
      borderTopRightRadius: radius['2xl'],
      backgroundColor: colors.bg.primary,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      paddingBottom: bottomInset + spacing.sm,
      overflow: 'hidden',
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    headerTitle: {
      ...typography.bodyMedium,
      fontFamily: fonts.semiBold,
      color: colors.text.primary,
      flex: 1,
      marginRight: spacing.md,
    },
    ownerActions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      marginRight: spacing.xs,
    },
    ownerBtn: {
      ...typography.caption,
      fontFamily: fonts.medium,
      color: colors.text.secondary,
    },
    ownerBtnDanger: {
      color: colors.semantic.error,
    },
    scroll: {
      paddingBottom: spacing.sm,
    },
    mediaWrap: {
      backgroundColor: colors.bg.secondary,
    },
    media: {
      width: '100%',
      height: mediaHeight,
    },
    mediaEmpty: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    body: {
      ...typography.body,
      color: colors.text.primary,
      lineHeight: 24,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
    },
    tags: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
    },
    tag: {
      paddingHorizontal: spacing.md,
      paddingVertical: 6,
      borderRadius: radius.full,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    tagText: {
      ...typography.caption,
      color: colors.text.secondary,
    },
  });
}
