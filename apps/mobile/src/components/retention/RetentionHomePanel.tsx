import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Image } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import type { DiscoverCard, FeedPost, RetentionHome } from '@creaap/types';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, hairlineWidth, fonts } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { AppIcon, TabIcons } from '@/components/ui/Icon';
import { MatchReasonHint } from '@/components/discover/MatchReasonHint';

interface RetentionWelcomeBannerProps {
  home: RetentionHome;
  onDismiss?: () => void;
  compact?: boolean;
}

export function RetentionWelcomeBanner({ home, onDismiss, compact }: RetentionWelcomeBannerProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createBannerStyles(colors), [colors]);
  const { checkIn, summary } = home;
  const message = checkIn.welcomeMessage;

  if (!message && checkIn.streak <= 1 && !compact) return null;

  const activityTotal =
    summary.newFollowers + summary.newLikes + summary.newComments + summary.newMatches;

  return (
    <View style={[styles.banner, compact && styles.bannerCompact]}>
      <View style={styles.row}>
        <View style={styles.textCol}>
          {message ? <Text style={styles.message}>{message}</Text> : null}
          {checkIn.streak > 1 ? (
            <Text style={styles.streak}>
              {checkIn.streak} días creando conexiones
            </Text>
          ) : null}
          {!message && activityTotal > 0 ? (
            <Text style={styles.message}>
              {activityTotal} novedades desde tu última visita
            </Text>
          ) : null}
        </View>
        {checkIn.streak > 1 ? (
          <View style={styles.streakBadge}>
            <AppIcon name={TabIcons.sparkles} size={14} color={colors.text.primary} />
            <Text style={styles.streakNum}>{checkIn.streak}</Text>
          </View>
        ) : null}
        {onDismiss ? (
          <Pressable onPress={onDismiss} hitSlop={12} accessibilityLabel="Cerrar">
            <AppIcon name={TabIcons.close} size={16} color={colors.text.tertiary} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

interface SuggestedActionsRowProps {
  actions: RetentionHome['suggestedActions'];
}

export function SuggestedActionsRow({ actions }: SuggestedActionsRowProps) {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createActionsStyles(colors), [colors]);

  if (actions.length === 0) return null;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scroll}
    >
      {actions.map((action) => (
        <Pressable
          key={action.id}
          style={styles.chip}
          onPress={() => router.push(action.route as never)}
          accessibilityRole="button"
        >
          <Text style={styles.chipLabel}>{action.label}</Text>
          <Text style={styles.chipReason}>{action.reason}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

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

interface WeeklyPulseCardProps {
  pulse: RetentionHome['weeklyPulse'];
}

export function WeeklyPulseCard({ pulse }: WeeklyPulseCardProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createPulseStyles(colors), [colors]);
  const total = pulse.interactions + pulse.saves;

  if (total < 2) return null;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Tu semana creativa</Text>
      <View style={styles.stats}>
        <PulseStat label="Interacciones" value={pulse.interactions} styles={styles} />
        <PulseStat label="Guardados" value={pulse.saves} styles={styles} />
        <PulseStat label="Colaboraciones" value={pulse.collaborations} styles={styles} />
      </View>
    </View>
  );
}

function PulseStat({
  label,
  value,
  styles,
}: {
  label: string;
  value: number;
  styles: ReturnType<typeof createPulseStyles>;
}) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

interface RetentionHomePanelProps {
  home: RetentionHome;
  showWelcome?: boolean;
  onDismissWelcome?: () => void;
}

export function RetentionHomePanel({ home, showWelcome = true, onDismissWelcome }: RetentionHomePanelProps) {
  return (
    <View>
      {showWelcome ? (
        <RetentionWelcomeBanner home={home} onDismiss={onDismissWelcome} />
      ) : null}
      <SuggestedActionsRow actions={home.suggestedActions} />
      <DailyPicksRail profiles={home.dailyPicks.profiles} posts={home.dailyPicks.posts} />
      <SavedHighlightsRail posts={home.savedHighlights} />
      <WeeklyPulseCard pulse={home.weeklyPulse} />
    </View>
  );
}

function createBannerStyles(colors: ColorPalette) {
  return StyleSheet.create({
    banner: {
      marginHorizontal: spacing.lg,
      marginBottom: spacing.md,
      padding: spacing.md,
      borderRadius: radius.lg,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    bannerCompact: {
      marginHorizontal: spacing.md,
      marginTop: spacing.sm,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: spacing.md,
    },
    textCol: { flex: 1, gap: 4 },
    message: {
      ...typography.bodyMedium,
      color: colors.text.primary,
      lineHeight: 22,
    },
    streak: {
      ...typography.caption,
      color: colors.text.secondary,
    },
    streakBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: spacing.sm,
      paddingVertical: 6,
      borderRadius: radius.full,
      backgroundColor: colors.bg.secondary,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    streakNum: {
      fontFamily: fonts.semiBold,
      fontSize: 13,
      color: colors.text.primary,
    },
  });
}

function createActionsStyles(colors: ColorPalette) {
  return StyleSheet.create({
    scroll: {
      paddingHorizontal: spacing.lg,
      gap: spacing.sm,
      paddingBottom: spacing.md,
    },
    chip: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: radius.lg,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      maxWidth: 160,
    },
    chipLabel: {
      ...typography.bodyMedium,
      fontFamily: fonts.medium,
      color: colors.text.primary,
    },
    chipReason: {
      ...typography.caption,
      color: colors.text.secondary,
      marginTop: 2,
    },
  });
}

function createRailStyles(colors: ColorPalette) {
  return StyleSheet.create({
    section: {
      marginBottom: spacing.lg,
    },
    header: {
      paddingHorizontal: spacing.lg,
      marginBottom: spacing.sm,
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.lg,
      marginBottom: spacing.sm,
    },
    title: {
      ...typography.h3,
      color: colors.text.primary,
    },
    subtitle: {
      ...typography.caption,
      color: colors.text.secondary,
      marginTop: 2,
    },
    link: {
      ...typography.caption,
      fontFamily: fonts.medium,
      color: colors.text.secondary,
    },
    scroll: {
      paddingHorizontal: spacing.lg,
      gap: spacing.sm,
    },
    profileCard: {
      width: 132,
      padding: spacing.sm,
      borderRadius: radius.lg,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      gap: 4,
    },
    postCard: {
      width: 140,
      padding: spacing.sm,
      borderRadius: radius.lg,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      gap: 6,
    },
    avatar: {
      width: 56,
      height: 56,
      borderRadius: 28,
      marginBottom: 4,
    },
    avatarPh: {
      backgroundColor: colors.border.subtle,
      alignItems: 'center',
      justifyContent: 'center',
    },
    postThumb: {
      width: '100%',
      height: 88,
      borderRadius: radius.md,
      backgroundColor: colors.bg.secondary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    name: {
      ...typography.caption,
      fontFamily: fonts.medium,
      color: colors.text.primary,
    },
    meta: {
      ...typography.caption,
      fontSize: 11,
      color: colors.text.secondary,
    },
  });
}

function createPulseStyles(colors: ColorPalette) {
  return StyleSheet.create({
    card: {
      marginHorizontal: spacing.lg,
      marginBottom: spacing.lg,
      padding: spacing.md,
      borderRadius: radius.lg,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    title: {
      ...typography.bodyMedium,
      fontFamily: fonts.medium,
      color: colors.text.primary,
      marginBottom: spacing.sm,
    },
    stats: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    stat: { alignItems: 'center', flex: 1 },
    statValue: {
      fontFamily: fonts.semiBold,
      fontSize: 18,
      color: colors.text.primary,
    },
    statLabel: {
      ...typography.caption,
      fontSize: 11,
      color: colors.text.secondary,
      marginTop: 2,
    },
  });
}
