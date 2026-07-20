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
import { AppModal } from '@design-system/components/AppModal';
import Animated from 'react-native-reanimated';
import { useModalEnteringUp } from '@design-system/a11y/entering-motion';
import { Video, ResizeMode } from 'expo-av';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, hairlineWidth, fonts, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { IconButton } from '@design-system/components/IconButton';
import { AppIcon, TabIcons } from '@design-system/icons';
import { ProfilePostActionBar } from './ProfilePostActionBar';
import { PostCommentsSheet } from '@features/social/presentation/components/PostCommentsSheet';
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
  const modalEntering = useModalEnteringUp();
  const [commentsOpen, setCommentsOpen] = useState(false);

  const openComments = useCallback(() => setCommentsOpen(true), []);
  const closeComments = useCallback(() => setCommentsOpen(false), []);

  if (!item) return null;

  const mediaUri = item.uri;

  return (
    <AppModal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View entering={modalEntering.backdrop} style={styles.backdrop} />
      </TouchableWithoutFeedback>

      <Animated.View entering={modalEntering.sheet} style={styles.sheet}>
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
      backgroundColor: colors.bg.overlay,
    },
    sheet: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      maxHeight: WINDOW_HEIGHT * 0.92,
      borderTopLeftRadius: layout.radius.md,
      borderTopRightRadius: layout.radius.md,
      backgroundColor: colors.bg.primary,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      paddingBottom: bottomInset + layout.space.sm,
      overflow: 'hidden',
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: layout.space.lg,
      paddingVertical: layout.space.md,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    headerTitle: {
      ...typography.bodyMedium,
      fontFamily: fonts.sansSemiBold,
      color: colors.text.primary,
      flex: 1,
      marginRight: layout.space.md,
    },
    ownerActions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.sm,
      marginRight: layout.space.xs,
    },
    ownerBtn: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.secondary,
    },
    ownerBtnDanger: {
      color: colors.semantic.error,
    },
    scroll: {
      paddingBottom: layout.space.sm,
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
      paddingHorizontal: layout.space.lg,
      paddingTop: layout.space.md,
    },
    tags: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: layout.space.sm,
      paddingHorizontal: layout.space.lg,
      paddingTop: layout.space.md,
    },
    tag: {
      paddingHorizontal: layout.space.md,
      paddingVertical: 6,
      borderRadius: layout.radius.pill,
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
