import React, { useMemo, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { useEnteringFade } from '@design-system/a11y/entering-motion';
import type { ProfilePostItem, ProfilePortfolioItem } from '@creaap/types';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, hairlineWidth, fonts, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { AppIcon, TabIcons } from '@design-system/icons';
import { mediaOverlay } from '@design-system/patterns/overlay-tokens';
import { profileHeroIconColor } from '@design-system/patterns/profile-hero-frame';
import { PROFILE_CONTENT_TABS, type ProfileContentTab } from './constants';
import { ProfilePostViewer } from './ProfilePostViewer';

const GRID_GAP = 2;
const COLS = 3;
const TILE = (Dimensions.get('window').width - layout.space.xl * 2 - GRID_GAP * (COLS - 1)) / COLS;

export type ProfileGalleryItem = {
  id: string;
  postId?: string;
  uri?: string | null;
  isVideo: boolean;
  title?: string | null;
  body?: string | null;
  tags: string[];
  type: string;
};

function postToGalleryItem(post: ProfilePostItem): ProfileGalleryItem {
  return {
    id: post.id,
    postId: post.id,
    uri: post.thumbnailUrl ?? post.mediaUrl,
    isVideo: post.type === 'VIDEO',
    title: post.title,
    body: post.body,
    tags: post.tags ?? [],
    type: post.type,
  };
}

function portfolioToGalleryItem(item: ProfilePortfolioItem): ProfileGalleryItem {
  return {
    id: item.id,
    uri: item.thumbnailUrl ?? item.mediaUrl,
    isVideo: item.mediaType === 'VIDEO',
    title: item.title,
    body: item.description,
    tags: item.tags ?? [],
    type: item.mediaType ?? 'IMAGE',
  };
}

interface ProfileContentTabsProps {
  posts: ProfilePostItem[];
  portfolio: ProfilePortfolioItem[];
  savedCount: number;
  isOwnProfile?: boolean;
  onSaveItem?: (item: ProfileGalleryItem, currentlySaved: boolean) => void;
  onCollaborate?: () => void;
  onEditPost?: (item: ProfileGalleryItem) => void;
  onDeletePost?: (item: ProfileGalleryItem) => void;
}

export function ProfileContentTabs({
  posts,
  portfolio,
  savedCount,
  isOwnProfile,
  onSaveItem,
  onCollaborate,
  onEditPost,
  onDeletePost,
}: ProfileContentTabsProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const tabEntering = useEnteringFade(160);
  const [tab, setTab] = useState<ProfileContentTab>('posts');
  const [viewerItem, setViewerItem] = useState<ProfileGalleryItem | null>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    switch (tab) {
      case 'videos':
        return posts.filter((p) => p.type === 'VIDEO');
      case 'photos':
        return posts.filter((p) => p.type === 'IMAGE');
      case 'audio':
        return posts.filter((p) => p.type === 'AUDIO');
      case 'collabs':
        return posts.filter((p) => p.type === 'PROJECT' || p.type === 'CALL');
      case 'saved':
        return [];
      default:
        return posts;
    }
  }, [posts, tab]);

  const gridItems = useMemo((): ProfileGalleryItem[] => {
    if (tab === 'saved') return [];
    if (tab === 'posts' && filtered.length === 0 && portfolio.length > 0) {
      return portfolio.map(portfolioToGalleryItem);
    }
    return filtered.map(postToGalleryItem);
  }, [filtered, portfolio, tab]);

  const handleSaveItem = useCallback(
    (item: ProfileGalleryItem) => {
      const currentlySaved = savedIds.has(item.id);
      onSaveItem?.(item, currentlySaved);
      setSavedIds((prev) => {
        const next = new Set(prev);
        if (currentlySaved) next.delete(item.id);
        else next.add(item.id);
        return next;
      });
    },
    [onSaveItem, savedIds],
  );

  const openItem = useCallback((item: ProfileGalleryItem) => {
    setViewerItem(item);
  }, []);

  const handleDeletePost = useCallback(
    (item: ProfileGalleryItem) => {
      onDeletePost?.(item);
      setViewerItem(null);
    },
    [onDeletePost],
  );

  return (
    <View style={styles.wrap}>
      <View style={styles.tabBar}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabRow}
        >
          {PROFILE_CONTENT_TABS.map((item) => {
            const active = tab === item.id;
            return (
              <Pressable
                key={item.id}
                onPress={() => setTab(item.id)}
                style={[styles.tab, active && styles.tabActive]}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                accessibilityLabel={item.label}
              >
                <AppIcon
                  name={item.icon}
                  size={20}
                  color={active ? colors.text.primary : colors.text.muted}
                />
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <Animated.View entering={tabEntering} key={tab}>
        {tab === 'audio' ? (
          <View style={styles.audioList}>
            {filtered.length === 0 ? (
              <EmptyHint colors={colors} text="Sin audio publicado" />
            ) : (
              filtered.map((item) => {
                const galleryItem = postToGalleryItem(item);
                return (
                  <Pressable
                    key={item.id}
                    onPress={() => openItem(galleryItem)}
                    style={({ pressed }) => [styles.audioRow, pressed && styles.rowPressed]}
                  >
                    <View style={styles.audioIcon}>
                      <AppIcon name="play" size={16} color={colors.text.secondary} />
                    </View>
                    <View style={styles.audioMeta}>
                      <Text style={styles.audioTitle} numberOfLines={1}>
                        {item.title ?? item.body ?? 'Audio'}
                      </Text>
                      <Text style={styles.audioSub} numberOfLines={1}>
                        {item.tags[0] ?? 'Música · Demo'}
                      </Text>
                    </View>
                    <AppIcon name="chevron-right" size={16} color={colors.text.tertiary} />
                  </Pressable>
                );
              })
            )}
          </View>
        ) : tab === 'saved' ? (
          <EmptyHint
            colors={colors}
            text={savedCount > 0 ? `${savedCount} piezas guardadas` : 'Sin guardados públicos'}
          />
        ) : tab === 'collabs' && filtered.length === 0 ? (
          <EmptyHint colors={colors} text="Sin colaboraciones publicadas" />
        ) : gridItems.length === 0 ? (
          <EmptyHint colors={colors} text="Sin contenido en esta sección" />
        ) : (
          <View style={styles.grid}>
            {gridItems.map((item) => (
              <Pressable
                key={item.id}
                style={styles.tile}
                onPress={() => openItem(item)}
                accessibilityRole="button"
                accessibilityLabel={item.title ?? 'Ver publicación'}
              >
                {item.uri ? (
                  <Image source={{ uri: item.uri }} style={styles.tileImage} />
                ) : (
                  <View style={[styles.tileImage, styles.tileEmpty]}>
                    <AppIcon name={TabIcons.image} size={20} color={colors.text.tertiary} />
                  </View>
                )}
                {item.isVideo ? (
                  <View style={styles.playBadge}>
                    <AppIcon name="play" size={11} color={profileHeroIconColor} />
                  </View>
                ) : null}
                {item.type === 'AUDIO' ? (
                  <View style={styles.audioBadge}>
                    <AppIcon name="play" size={10} color={profileHeroIconColor} />
                  </View>
                ) : null}
              </Pressable>
            ))}
          </View>
        )}
      </Animated.View>

      <ProfilePostViewer
        item={viewerItem}
        visible={viewerItem !== null}
        onClose={() => setViewerItem(null)}
        onSave={handleSaveItem}
        onCollaborate={onCollaborate}
        saved={viewerItem ? savedIds.has(viewerItem.id) : false}
        isOwnProfile={isOwnProfile}
        onEdit={onEditPost}
        onDelete={onDeletePost ? handleDeletePost : undefined}
      />
    </View>
  );
}

function EmptyHint({ text, colors }: { text: string; colors: ColorPalette }) {
  return (
    <View style={{ paddingVertical: layout.space.xl, alignItems: 'center' }}>
      <Text style={{ ...typography.body, color: colors.text.secondary, fontSize: 14 }}>{text}</Text>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: { gap: layout.space.sm },
    tabBar: {
      marginHorizontal: -layout.space.xl,
    },
    tabRow: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingHorizontal: layout.space.md,
    },
    tab: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: layout.space.sm,
      borderBottomWidth: 2,
      borderBottomColor: 'transparent',
    },
    tabActive: {
      borderBottomColor: colors.text.primary,
    },
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: GRID_GAP,
    },
    tile: {
      width: TILE,
      height: TILE * 1.25,
      position: 'relative',
      backgroundColor: colors.border.subtle,
    },
    tileImage: {
      width: '100%',
      height: '100%',
    },
    tileEmpty: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    playBadge: {
      position: 'absolute',
      top: 6,
      right: 6,
      width: 20,
      height: 20,
      borderRadius: 10,
      backgroundColor: mediaOverlay.mediaScrimStrong,
      alignItems: 'center',
      justifyContent: 'center',
    },
    audioBadge: {
      position: 'absolute',
      bottom: 6,
      left: 6,
      width: 18,
      height: 18,
      borderRadius: 9,
      backgroundColor: mediaOverlay.mediaScrimStrong,
      alignItems: 'center',
      justifyContent: 'center',
    },
    audioList: { gap: 0 },
    audioRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
      paddingVertical: layout.space.md,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    rowPressed: {
      opacity: 0.65,
    },
    audioIcon: {
      width: 40,
      height: 40,
      borderRadius: 8,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      alignItems: 'center',
      justifyContent: 'center',
    },
    audioMeta: { flex: 1, gap: 2 },
    audioTitle: {
      ...typography.bodyMedium,
      color: colors.text.primary,
    },
    audioSub: {
      ...typography.caption,
      color: colors.text.secondary,
    },
  });
}
