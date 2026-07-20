import React, { useMemo } from 'react';
import { View, Text, Pressable, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import type { DiscoverCard, FeedPost } from '@creaap/types';
import { useTheme } from '@design-system/theme/ThemeContext';
import { AppIcon, TabIcons } from '@design-system/icons';
import { MatchReasonHint } from '@design-system/patterns';
import { createRailStyles } from './retentionPanelStyles';

interface DailyPicksRailProps {
  profiles: DiscoverCard[];
  posts: FeedPost[];
}

export function DailyPicksRail({ profiles, posts }: DailyPicksRailProps) {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createRailStyles(colors), [colors]);

  if (profiles.length === 0 && posts.length === 0) return null;

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.title}>Selección de hoy</Text>
        <Text style={styles.subtitle}>Por afinidad creativa, no al azar</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {profiles.map((p) => (
          <Pressable
            key={p.id}
            style={styles.profileCard}
            onPress={() => router.push(`/profile/${p.username}`)}
          >
            {p.avatarUrl ? (
              <Image source={{ uri: p.avatarUrl }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, styles.avatarPh]} />
            )}
            <Text style={styles.name} numberOfLines={1}>{p.displayName}</Text>
            <Text style={styles.meta} numberOfLines={1}>
              {p.disciplines[0] ?? 'Creativo'}
            </Text>
            <MatchReasonHint reasons={p.matchReasons} />
          </Pressable>
        ))}
        {posts.map((post) => (
          <Pressable
            key={post.id}
            style={styles.postCard}
            onPress={() => router.push('/(tabs)/feed')}
          >
            {post.thumbnailUrl || post.mediaUrl ? (
              <Image
                source={{ uri: post.thumbnailUrl ?? post.mediaUrl! }}
                style={styles.postThumb}
              />
            ) : (
              <View style={[styles.postThumb, styles.avatarPh]}>
                <AppIcon name={TabIcons.image} size={20} color={colors.text.tertiary} />
              </View>
            )}
            <Text style={styles.name} numberOfLines={2}>{post.title ?? 'Publicación'}</Text>
            <Text style={styles.meta} numberOfLines={1}>@{post.author?.username}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
