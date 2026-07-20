import React, { useMemo } from 'react';
import { View, Text, Pressable, Image } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import type {
  Collection,
  FeedPost,
  ProfileSummary,
  SearchWorkResult,
} from '@creaap/types';
import { useTheme } from '@design-system/theme/ThemeContext';
import { AppIcon, TabIcons } from '@design-system/icons';
import {
  createSearchRowStyles,
  searchBadgeStyles,
  searchSectionStyles,
} from './searchResultsPanelStyles';

export function SearchResultSection({
  title,
  count,
  children,
  delay = 0,
}: {
  title: string;
  count?: number;
  children: React.ReactNode;
  delay?: number;
}) {
  const { colors } = useTheme();

  return (
    <Animated.View entering={FadeInDown.duration(220).delay(delay)} style={searchSectionStyles.wrap}>
      <View style={searchSectionStyles.header}>
        <Text style={[searchSectionStyles.title, { color: colors.text.muted }]}>{title}</Text>
        {count != null && count > 0 ? (
          <Text style={[searchSectionStyles.count, { color: colors.text.tertiary }]}>{count}</Text>
        ) : null}
      </View>
      {children}
    </Animated.View>
  );
}

export function SearchAffinityBadge({ score }: { score?: number }) {
  const { colors } = useTheme();
  if (score == null || score < 40) return null;

  return (
    <View
      style={[
        searchBadgeStyles.wrap,
        { backgroundColor: colors.bg.elevated, borderColor: colors.border.subtle },
      ]}
    >
      <Text style={[searchBadgeStyles.text, { color: colors.text.secondary }]}>{score}% match</Text>
    </View>
  );
}

export function SearchPersonRow({
  person,
  onPress,
}: {
  person: ProfileSummary;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => createSearchRowStyles(colors), [colors]);

  return (
    <Pressable style={styles.row} onPress={onPress} accessibilityRole="button">
      {person.avatarUrl ? (
        <Image source={{ uri: person.avatarUrl }} style={styles.thumbRound} />
      ) : (
        <View style={[styles.thumbRound, styles.thumbPh]} />
      )}
      <View style={styles.meta}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>{person.displayName}</Text>
          {person.isVerified ? (
            <AppIcon name="circle-check" size={14} color={colors.text.secondary} />
          ) : null}
          <SearchAffinityBadge score={person.affinityScore} />
        </View>
        <Text style={styles.sub} numberOfLines={1}>
          @{person.username}
          {person.disciplines[0] ? ` · ${person.disciplines[0]}` : ''}
          {person.location ? ` · ${person.location}` : ''}
        </Text>
      </View>
      <AppIcon name="chevron-right" size={16} color={colors.text.tertiary} />
    </Pressable>
  );
}

export function SearchWorkRow({
  work,
  onPress,
}: {
  work: SearchWorkResult;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => createSearchRowStyles(colors), [colors]);
  const imageUri = work.thumbnailUrl ?? work.mediaUrl;

  return (
    <Pressable style={styles.row} onPress={onPress} accessibilityRole="button">
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.thumb} />
      ) : (
        <View style={[styles.thumb, styles.thumbPh]}>
          <AppIcon name={TabIcons.image} size={18} color={colors.text.tertiary} />
        </View>
      )}
      <View style={styles.meta}>
        <Text style={styles.title} numberOfLines={1}>
          {work.title ?? 'Obra'}
        </Text>
        <Text style={styles.sub} numberOfLines={1}>
          {work.profile.displayName}
        </Text>
      </View>
      <AppIcon name="chevron-right" size={16} color={colors.text.tertiary} />
    </Pressable>
  );
}

export function SearchPostRow({ post, onPress }: { post: FeedPost; onPress: () => void }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createSearchRowStyles(colors), [colors]);
  const imageUri = post.thumbnailUrl ?? post.mediaUrl;
  const iconName =
    post.type === 'VIDEO' ? 'video' : post.type === 'AUDIO' ? 'file-text' : TabIcons.image;

  return (
    <Pressable style={styles.row} onPress={onPress} accessibilityRole="button">
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.thumb} />
      ) : (
        <View style={[styles.thumb, styles.thumbPh]}>
          <AppIcon name={iconName} size={18} color={colors.text.tertiary} />
        </View>
      )}
      <View style={styles.meta}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>
            {post.title ?? post.body ?? 'Publicación'}
          </Text>
          <SearchAffinityBadge score={post.affinityScore} />
        </View>
        <Text style={styles.sub} numberOfLines={1}>
          {post.author.displayName} · {post.type.toLowerCase()}
        </Text>
      </View>
      <AppIcon name="chevron-right" size={16} color={colors.text.tertiary} />
    </Pressable>
  );
}

export function SearchCollectionRow({
  item,
  onPress,
}: {
  item: Collection;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => createSearchRowStyles(colors), [colors]);
  const cover = item.coverUrls[0];

  return (
    <Pressable style={styles.row} onPress={onPress} accessibilityRole="button">
      {cover ? (
        <Image source={{ uri: cover }} style={styles.thumb} />
      ) : (
        <View style={[styles.thumb, styles.thumbPh]}>
          <AppIcon name="bookmark" size={18} color={colors.text.tertiary} />
        </View>
      )}
      <View style={styles.meta}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.sub}>{item.itemCount} elementos</Text>
      </View>
      <AppIcon name="chevron-right" size={16} color={colors.text.tertiary} />
    </Pressable>
  );
}

export function SearchOpportunityRow({
  title,
  subtitle,
  onPress,
}: {
  title: string;
  subtitle: string;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => createSearchRowStyles(colors), [colors]);

  return (
    <Pressable style={styles.row} onPress={onPress} accessibilityRole="button">
      <View style={[styles.thumb, styles.thumbPh]}>
        <AppIcon name="handshake" size={18} color={colors.text.tertiary} />
      </View>
      <View style={styles.meta}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.sub} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>
      <AppIcon name="chevron-right" size={16} color={colors.text.tertiary} />
    </Pressable>
  );
}
