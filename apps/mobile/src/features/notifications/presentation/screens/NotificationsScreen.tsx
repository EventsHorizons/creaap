import { useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, RefreshControl } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { Screen } from '@design-system/components/ScreenHeader';
import { BackButton } from '@design-system/components/BackButton';
import { LoadingSkeleton } from '@design-system/components/LoadingSkeleton';
import { EmptyState } from '@design-system/components/EmptyState';
import { NotificationRow } from '@features/notifications/presentation/components/NotificationRow';
import { AppIcon, TabIcons, type AppIconName } from '@design-system/icons';
import {
  useNotifications,
  useMarkNotificationRead,
  useMarkAllNotificationsRead,
} from '@features/notifications/infrastructure/queries/useNotifications';
import { useSocialActivity } from '@features/profile/infrastructure/queries/useSocial';
import { useSafeTabBarHeight } from '@shared/hooks/useSafeTabBarHeight';
import { useTheme } from '@design-system/theme/ThemeContext';
import { layout, typography, hairlineWidth, fonts } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import type { NotificationItem, SocialActivityItem } from '@creaap/types';
import { NAV } from '@/content/navigationCopy';
import { ASYNC_COPY, NOTIFICATIONS_STATES } from '@/content/screenStates';
import { AsyncScreenBody } from '@design-system/components/AsyncScreenBody';
import type { AsyncScreenStatus } from '@design-system/components/AsyncScreenBody';
import { NOTIFICATIONS_LIST_PERFORMANCE_PROPS } from '@design-system/a11y/list-performance';
import { hitSlopForSize } from '@design-system/a11y/touch-target';

type NotificationListRow =
  | { kind: 'section'; id: string; title: string }
  | { kind: 'activity'; id: string; item: SocialActivityItem }
  | { kind: 'notification'; id: string; item: NotificationItem };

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
      return 'handshake';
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
    isError: notifsError,
    refetch: refetchNotifs,
    isRefetching: refetchingNotifs,
  } = useNotifications();
  const {
    data: activityData,
    isLoading: loadingActivity,
    isError: activityError,
    refetch: refetchActivity,
    isRefetching: refetchingActivity,
  } = useSocialActivity();
  const markRead = useMarkNotificationRead();
  const markAllRead = useMarkAllNotificationsRead();

  const activity = activityData?.data ?? [];
  const isLoading = loadingNotifs || loadingActivity;
  const isError = notifsError || activityError;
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
        router.push(`/post/${data.postId}` as Href);
        return;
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
      if (item.postId) {
        router.push(`/post/${item.postId}` as Href);
        return;
      }
    },
    [router],
  );

  const unreadCount = notifications?.filter((n) => !n.readAt).length ?? 0;
  const hasContent = (notifications?.length ?? 0) > 0 || activity.length > 0;

  const rows = useMemo((): NotificationListRow[] => {
    const result: NotificationListRow[] = [];
    if (activity.length > 0) {
      result.push({ kind: 'section', id: 'activity-section', title: 'Actividad reciente' });
      for (const item of activity) {
        result.push({ kind: 'activity', id: item.id, item });
      }
    }
    if (notifications && notifications.length > 0) {
      result.push({ kind: 'section', id: 'notif-section', title: 'Notificaciones' });
      for (const item of notifications) {
        result.push({ kind: 'notification', id: item.id, item });
      }
    }
    return result;
  }, [activity, notifications]);

  const renderItem = useCallback(
    ({ item: row }: { item: NotificationListRow }) => {
      if (row.kind === 'section') {
        return <Text style={styles.section}>{row.title}</Text>;
      }
      if (row.kind === 'activity') {
        const item = row.item;
        return (
          <Pressable style={styles.row} onPress={() => openActivity(item)}>
            <View style={styles.iconWrap}>
              <AppIcon
                name={notificationIcon(item.type)}
                size={16}
                color={colors.text.primary}
              />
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
        <NotificationRow
          item={item}
          unread={!item.readAt}
          timeLabel={formatRelativeTime(item.createdAt)}
          onPress={() => openNotification(item)}
          onMarkRead={() => {
            if (!item.readAt) markRead.mutate(item.id);
          }}
        />
      );
    },
    [styles, colors.text.primary, openActivity, openNotification, markRead],
  );

  const keyExtractor = useCallback((row: NotificationListRow) => row.id, []);

  let asyncStatus: AsyncScreenStatus = 'ready';
  if (isLoading) asyncStatus = 'loading';
  else if (isError && !hasContent) asyncStatus = 'error';
  else if (!hasContent) asyncStatus = 'empty';

  return (
    <AsyncScreenBody
      status={asyncStatus}
      loading={
        <Screen edges={['top']}>
          <NotificationsHeader unreadCount={unreadCount} />
          <LoadingSkeleton variant="list" />
        </Screen>
      }
      error={
        <Screen edges={['top']}>
          <NotificationsHeader unreadCount={0} />
          <EmptyState
            variant="error"
            iconName="bell"
            title={ASYNC_COPY.errorTitle}
            description={NOTIFICATIONS_STATES.errorDescription}
            actionLabel={ASYNC_COPY.retryLabel}
            onAction={handleRefresh}
          />
        </Screen>
      }
      empty={
        <Screen edges={['top']} style={styles.screen}>
          <NotificationsHeader unreadCount={0} />
          <EmptyState
            variant="empty"
            iconName="bell"
            title={NOTIFICATIONS_STATES.emptyTitle}
            description={NOTIFICATIONS_STATES.emptyDescription}
            actionLabel={NAV.goDiscover}
            onAction={() => router.push('/(tabs)/discover')}
          />
        </Screen>
      }
    >
      <Screen edges={['top']} style={styles.screen}>
        <NotificationsHeader
          unreadCount={unreadCount}
          onMarkAllRead={unreadCount > 0 ? () => markAllRead.mutate() : undefined}
        />

        <FlatList
          data={rows}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={handleRefresh}
              tintColor={colors.text.primary}
            />
          }
          {...NOTIFICATIONS_LIST_PERFORMANCE_PROPS}
        />
      </Screen>
    </AsyncScreenBody>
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
      <BackButton fallback="/(tabs)/discover" />
      <View style={styles.titleWrap}>
        <Text style={styles.title}>{NAV.screenNotifications}</Text>
        {unreadCount > 0 ? (
          <Text style={styles.badge}>{unreadCount} nueva{unreadCount === 1 ? '' : 's'}</Text>
        ) : null}
      </View>
      {onMarkAllRead ? (
        <Pressable
          onPress={onMarkAllRead}
          hitSlop={hitSlopForSize(32)}
          accessibilityRole="button"
          accessibilityLabel="Marcar todas como leídas"
        >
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
      paddingHorizontal: layout.space.md,
      paddingVertical: layout.space.sm,
      gap: layout.space.sm,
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
      paddingHorizontal: layout.space.lg,
      paddingBottom: tabBarHeight + layout.space.md,
    },
    section: {
      ...typography.caption,
      fontFamily: fonts.sansSemiBold,
      color: colors.text.tertiary,
      textTransform: 'uppercase',
      letterSpacing: 0.6,
      marginTop: layout.space.lg,
      marginBottom: layout.space.sm,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: layout.space.md,
      paddingVertical: layout.space.md,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    rowUnread: {
      backgroundColor: colors.bg.elevated,
      marginHorizontal: -layout.space.sm,
      paddingHorizontal: layout.space.sm,
      borderRadius: layout.radius.md,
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

