import { useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/ScreenHeader';
import { BackButton } from '@/components/ui/BackButton';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { AppIcon, TabIcons, type AppIconName } from '@/components/ui/Icon';
import {
  useNotifications,
  useMarkNotificationRead,
  useMarkAllNotificationsRead,
} from '@/hooks/useNotifications';
import { useSocialActivity } from '@/hooks/useSocial';
import { useSafeTabBarHeight } from '@/hooks/useSafeTabBarHeight';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, hairlineWidth, fonts } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import type { NotificationItem, SocialActivityItem } from '@creaap/types';
import { NAV } from '@/content/navigationCopy';

function formatRelativeTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60_000);
  if (mins < 1) return 'ahora';
  if (mins < 60) return `hace ${mins}m`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `hace ${hours}h`;
  const days = Math.floor(hours / 24);
  return `hace ${days}d`;
}

function notificationIcon(type: string): AppIconName {
  switch (type) {
    case 'FOLLOW':
      return TabIcons.people;
    case 'LIKE':
      return 'heart';
    case 'COMMENT':
      return 'message-circle';
    case 'COLLABORATION':
      return 'sparkles';
    case 'MATCH':
      return TabIcons.people;
    case 'DAILY_PICK':
      return TabIcons.sparkles;
    case 'STREAK':
      return 'flame';
    case 'RETURN_SUMMARY':
      return 'bell';
    case 'WEEKLY_PULSE':
      return 'bar-chart-2';
    case 'SAVED_REMINDER':
      return 'bookmark';
    case 'OPPORTUNITY':
      return 'briefcase';
    default:
      return 'bell';
  }
}

export default function NotificationsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const tabBarHeight = useSafeTabBarHeight();
  const styles = useMemo(() => createStyles(colors, tabBarHeight), [colors, tabBarHeight]);

  const {
    data: notifications,
    isLoading: loadingNotifs,
    refetch: refetchNotifs,
    isRefetching: refetchingNotifs,
  } = useNotifications();
  const {
    data: activityData,
    isLoading: loadingActivity,
    refetch: refetchActivity,
    isRefetching: refetchingActivity,
  } = useSocialActivity();
  const markRead = useMarkNotificationRead();
  const markAllRead = useMarkAllNotificationsRead();

  const activity = activityData?.data ?? [];
  const isLoading = loadingNotifs || loadingActivity;
  const isRefetching = refetchingNotifs || refetchingActivity;

  const handleRefresh = useCallback(() => {
    void refetchNotifs();
    void refetchActivity();
  }, [refetchNotifs, refetchActivity]);

  const openNotification = useCallback(
    (item: NotificationItem) => {
      if (!item.readAt) markRead.mutate(item.id);
      const data = item.data ?? {};
      if (data.route && typeof data.route === 'string') {
        router.push(data.route as never);
        return;
      }
      if (data.username && typeof data.username === 'string') {
        router.push(`/profile/${data.username}`);
        return;
      }
      if (data.postId && typeof data.postId === 'string') {
        router.push('/(tabs)/feed');
      }
    },
    [markRead, router],
  );

  const openActivity = useCallback(
    (item: SocialActivityItem) => {
      if (item.username) {
        router.push(`/profile/${item.username}`);
        return;
      }
      if (item.postId) router.push('/(tabs)/feed');
    },
    [router],
  );

  const unreadCount = notifications?.filter((n) => !n.readAt).length ?? 0;

  if (isLoading) {
    return (
      <Screen edges={['top']}>
        <NotificationsHeader unreadCount={unreadCount} />
        <LoadingSkeleton variant="list" />
      </Screen>
    );
  }

  const hasContent = (notifications?.length ?? 0) > 0 || activity.length > 0;

  return (
    <Screen edges={['top']} style={styles.screen}>
      <NotificationsHeader
        unreadCount={unreadCount}
        onMarkAllRead={unreadCount > 0 ? () => markAllRead.mutate() : undefined}
      />

      {!hasContent ? (
        <EmptyState
          iconName="bell"
          title="Sin novedades"
          description="Aquí verás matches, colaboraciones, comentarios y seguidores."
          actionLabel={NAV.goDiscover}
          onAction={() => router.push('/(tabs)/discover')}
        />
      ) : (
        <FlatList
          data={[
            ...(activity.length > 0
              ? [{ kind: 'section' as const, id: 'activity-section', title: 'Actividad reciente' }]
              : []),
            ...activity.map((a) => ({ kind: 'activity' as const, id: a.id, item: a })),
            ...(notifications && notifications.length > 0
              ? [{ kind: 'section' as const, id: 'notif-section', title: 'Notificaciones' }]
              : []),
            ...(notifications ?? []).map((n) => ({ kind: 'notification' as const, id: n.id, item: n })),
          ]}
          keyExtractor={(row) => row.id}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={handleRefresh} tintColor={colors.text.primary} />
          }
          renderItem={({ item: row }) => {
            if (row.kind === 'section') {
              return <Text style={styles.section}>{row.title}</Text>;
            }
            if (row.kind === 'activity') {
              const item = row.item;
              return (
                <Pressable style={styles.row} onPress={() => openActivity(item)}>
                  <View style={styles.iconWrap}>
                    <AppIcon name={notificationIcon(item.type)} size={16} color={colors.text.primary} />
                  </View>
                  <View style={styles.rowBody}>
                    <Text style={styles.rowTitle}>{item.title}</Text>
                    {item.subtitle ? (
                      <Text style={styles.rowSubtitle} numberOfLines={2}>
                        {item.subtitle}
                      </Text>
                    ) : null}
                    <Text style={styles.rowTime}>{formatRelativeTime(item.createdAt)}</Text>
                  </View>
                </Pressable>
              );
            }
            const item = row.item;
            return (
              <Pressable style={[styles.row, !item.readAt && styles.rowUnread]} onPress={() => openNotification(item)}>
                <View style={styles.iconWrap}>
                  <AppIcon name={notificationIcon(item.type)} size={16} color={colors.text.primary} />
                </View>
                <View style={styles.rowBody}>
                  <Text style={styles.rowTitle}>{item.title}</Text>
                  {item.body ? (
                    <Text style={styles.rowSubtitle} numberOfLines={2}>
                      {item.body}
                    </Text>
                  ) : null}
                  <Text style={styles.rowTime}>{formatRelativeTime(item.createdAt)}</Text>
                </View>
                {!item.readAt ? <View style={styles.unreadDot} /> : null}
              </Pressable>
            );
          }}
        />
      )}
    </Screen>
  );
}

function NotificationsHeader({
  unreadCount = 0,
  onMarkAllRead,
}: {
  unreadCount?: number;
  onMarkAllRead?: () => void;
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => createHeaderStyles(colors), [colors]);

  return (
    <View style={styles.bar}>
      <BackButton fallback="/(tabs)/feed" />
      <View style={styles.titleWrap}>
        <Text style={styles.title}>{NAV.screenNotifications}</Text>
        {unreadCount > 0 ? (
          <Text style={styles.badge}>{unreadCount} nueva{unreadCount === 1 ? '' : 's'}</Text>
        ) : null}
      </View>
      {onMarkAllRead ? (
        <Pressable onPress={onMarkAllRead} hitSlop={8} accessibilityRole="button" accessibilityLabel="Marcar todas como leídas">
          <Text style={styles.markAll}>Leídas</Text>
        </Pressable>
      ) : (
        <View style={styles.spacer} />
      )}
    </View>
  );
}

function createHeaderStyles(colors: ColorPalette) {
  return StyleSheet.create({
    bar: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      gap: spacing.sm,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    titleWrap: { flex: 1 },
    title: { ...typography.h2, color: colors.text.primary },
    badge: { ...typography.caption, color: colors.text.secondary, marginTop: 2 },
    markAll: {
      ...typography.bodyMedium,
      fontSize: 14,
      color: colors.text.secondary,
    },
    spacer: { width: 48 },
  });
}

function createStyles(colors: ColorPalette, tabBarHeight: number) {
  return StyleSheet.create({
    screen: { flex: 1 },
    list: {
      paddingHorizontal: spacing.lg,
      paddingBottom: tabBarHeight + spacing.md,
    },
    section: {
      ...typography.caption,
      fontFamily: fonts.semiBold,
      color: colors.text.tertiary,
      textTransform: 'uppercase',
      letterSpacing: 0.6,
      marginTop: spacing.lg,
      marginBottom: spacing.sm,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: spacing.md,
      paddingVertical: spacing.md,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    rowUnread: {
      backgroundColor: colors.bg.elevated,
      marginHorizontal: -spacing.sm,
      paddingHorizontal: spacing.sm,
      borderRadius: radius.lg,
    },
    iconWrap: {
      width: 36,
      height: 36,
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    rowBody: { flex: 1 },
    rowTitle: {
      ...typography.bodyMedium,
      color: colors.text.primary,
      lineHeight: 20,
    },
    rowSubtitle: {
      ...typography.body,
      fontSize: 13,
      color: colors.text.secondary,
      marginTop: 2,
      lineHeight: 18,
    },
    rowTime: {
      ...typography.caption,
      color: colors.text.tertiary,
      marginTop: 4,
    },
    unreadDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: colors.text.primary,
      marginTop: 6,
    },
  });
}
