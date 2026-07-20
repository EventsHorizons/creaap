import React, { useMemo } from 'react';
import { View, Text, Pressable, ScrollView, Image } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import type { FeedPost } from '@creaap/types';
import { useTheme } from '@design-system/theme/ThemeContext';
import { AppIcon } from '@design-system/icons';
import { createRailStyles } from './retentionPanelStyles';

interface SavedHighlightsRailProps {
  posts: FeedPost[];
}

export function SavedHighlightsRail({ posts }: SavedHighlightsRailProps) {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createRailStyles(colors), [colors]);

  if (posts.length === 0) return null;

  return (
    <View style={styles.section}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Tus guardados</Text>
          <Text style={styles.subtitle}>Referencias para retomar</Text>
        </View>
        <Pressable onPress={() => router.push('/library' as Href)} hitSlop={8}>
          <Text style={styles.link}>Ver todo</Text>
        </Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {posts.map((post) => (
          <Pressable
            key={post.id}
            style={styles.postCard}
            onPress={() => router.push(`/post/${post.id}` as Href)}
          >
            {post.thumbnailUrl || post.mediaUrl ? (
              <Image
                source={{ uri: post.thumbnailUrl ?? post.mediaUrl! }}
                style={styles.postThumb}
              />
            ) : (
              <View style={[styles.postThumb, styles.avatarPh]}>
                <AppIcon name="bookmark" size={18} color={colors.text.tertiary} />
              </View>
            )}
            <Text style={styles.name} numberOfLines={2}>{post.title ?? 'Guardado'}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
