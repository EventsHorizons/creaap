import { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { Screen } from '@design-system/components/ScreenHeader';
import { LoadingSkeleton } from '@design-system/components/LoadingSkeleton';
import { EmptyState } from '@design-system/components/EmptyState';
import { AsyncScreenBody } from '@design-system/components/AsyncScreenBody';
import { AppIcon, TabIcons } from '@design-system/icons';
import { useMatches, useConversations } from '@features/connect/infrastructure/queries/useConnect';
import { useStartConversation } from '@features/connect/infrastructure/queries/useChatActions';
import { useTabUnreadNotifications } from '@core/providers/TabDataProvider';
import { useTabFocused } from '@shared/hooks/useTabFocused';
import { useTheme } from '@design-system/theme/ThemeContext';
import { layout, typography, fonts, hairlineWidth } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { NAV } from '@/content/navigationCopy';
import { ASYNC_COPY, CONNECT_STATES } from '@/content/screenStates';
import type { AsyncScreenStatus } from '@design-system/components/AsyncScreenBody';

export default function ConnectScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const isFocused = useTabFocused();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const {
    data: matches,
    isLoading: loadingMatches,
    isError: matchesError,
    refetch: refetchMatches,
  } = useMatches(isFocused);
  const {
    data: conversations,
    isLoading: loadingConversations,
    isError: conversationsError,
    refetch: refetchConversations,
  } = useConversations(isFocused);
  const unreadNotifications = useTabUnreadNotifications();
  const startConversation = useStartConversation();

  const matchList = matches ?? [];
  const conversationList = conversations ?? [];
  const hasContent = matchList.length > 0 || conversationList.length > 0;

  /** Boot: espera matches; no bloquea toda la UI si solo tardan los mensajes. */
  const bootLoading = loadingMatches && matches === undefined;
  const hardError = matchesError && matches === undefined;
  const waitingForEmpty =
    !bootLoading &&
    !hardError &&
    !hasContent &&
    (loadingConversations || conversations === undefined) &&
    !conversationsError;

  let asyncStatus: AsyncScreenStatus = 'ready';
  if (bootLoading || waitingForEmpty) asyncStatus = 'loading';
  else if (hardError || (conversationsError && !hasContent && matches !== undefined)) {
    asyncStatus = 'error';
  } else if (!hasContent) asyncStatus = 'empty';

  const refetchAll = () => {
    void refetchMatches();
    void refetchConversations();
  };

  return (
    <AsyncScreenBody
      status={asyncStatus}
      loading={
        <Screen edges={['top']}>
          <ConnectHeader />
          <LoadingSkeleton variant="list" />
        </Screen>
      }
      error={
        <Screen edges={['top']}>
          <ConnectHeader />
          <EmptyState
            variant="error"
            iconName={TabIcons.people}
            title={ASYNC_COPY.errorTitle}
            description={CONNECT_STATES.errorDescription}
            actionLabel={ASYNC_COPY.retryLabel}
            onAction={refetchAll}
          />
        </Screen>
      }
      empty={
        <Screen edges={['top']}>
          <ConnectHeader />
          <EmptyState
            variant="empty"
            iconName={TabIcons.people}
            title={CONNECT_STATES.emptyTitle}
            description={CONNECT_STATES.emptyDescription}
            actionLabel={NAV.goDiscover}
            onAction={() => router.push('/(tabs)/discover')}
          />
        </Screen>
      }
    >
      <Screen edges={['top']}>
        <ConnectHeader />

        <ScrollView contentContainerStyle={styles.scroll}>
          {unreadNotifications > 0 ? (
            <Pressable style={styles.notice} onPress={() => router.push('/(tabs)/notifications')}>
              <Text style={styles.noticeText}>
                {unreadNotifications}{' '}
                {unreadNotifications === 1 ? 'notificación nueva' : 'notificaciones nuevas'}
              </Text>
              <Text style={styles.noticeLink}>Ver todo</Text>
            </Pressable>
          ) : null}

          {matchList.length > 0 ? (
            <>
              <Text style={styles.section}>Tus matches</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.matchesRow}
              >
                {matchList.map((item) => (
                  <Pressable
                    key={item.id}
                    style={styles.matchCard}
                    onPress={() => {
                      const userId = item.user?.userId;
                      if (userId) {
                        startConversation.mutate({
                          otherUserId: userId,
                          displayName: item.user?.displayName,
                        });
                      } else if (item.user?.username) {
                        router.push(`/profile/${item.user.username}`);
                      }
                    }}
                  >
                    {item.user?.avatarUrl ? (
                      <Image source={{ uri: item.user.avatarUrl }} style={styles.matchAvatar} />
                    ) : (
                      <View style={[styles.matchAvatar, styles.avatarPh]} />
                    )}
                    <Text style={styles.matchName} numberOfLines={1}>
                      {item.user?.displayName}
                    </Text>
                    <Text style={styles.matchAction}>Mensaje</Text>
                  </Pressable>
                ))}
              </ScrollView>
            </>
          ) : null}

          <Text style={styles.section}>Mensajes</Text>
          {loadingConversations && conversations === undefined ? (
            <Text style={styles.emptyMsg}>{CONNECT_STATES.messagesLoading}</Text>
          ) : conversationList.length === 0 ? (
            <Text style={styles.emptyMsg}>{CONNECT_STATES.messagesHint}</Text>
          ) : (
            conversationList.map((item) => (
              <Pressable
                key={item.id}
                style={styles.convRow}
                onPress={() => {
                  const name = item.participant?.displayName ?? 'Chat';
                  router.push(`/chat/${item.id}?title=${encodeURIComponent(name)}`);
                }}
              >
                {item.participant?.avatarUrl ? (
                  <Image source={{ uri: item.participant.avatarUrl }} style={styles.convAvatar} />
                ) : (
                  <View style={[styles.convAvatar, styles.avatarPh]} />
                )}
                <View style={styles.convText}>
                  <Text style={styles.convName}>{item.participant?.displayName}</Text>
                  <Text style={styles.convPreview} numberOfLines={1}>
                    {item.lastMessage ?? 'Sin mensajes'}
                  </Text>
                </View>
                {item.unreadCount > 0 ? (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>
                      {item.unreadCount > 9 ? '9+' : item.unreadCount}
                    </Text>
                  </View>
                ) : (
                  <AppIcon name="chevron-forward" size={16} color={colors.text.muted} />
                )}
              </Pressable>
            ))
          )}
        </ScrollView>
      </Screen>
    </AsyncScreenBody>
  );
}

function ConnectHeader() {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.header}>
      <View style={styles.headerRow}>
        <View style={styles.headerText}>
          <Text style={styles.eyebrow}>Matches y mensajes</Text>
          <Text style={styles.title}>{NAV.screenConnect}</Text>
        </View>
        <Pressable onPress={() => router.push('/collaborations' as Href)} hitSlop={8}>
          <Text style={styles.link}>Colaboraciones</Text>
        </Pressable>
      </View>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    header: {
      paddingHorizontal: layout.space.xl,
      paddingTop: layout.space.lg,
      paddingBottom: layout.space.md,
      gap: layout.space.xs,
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: layout.space.md,
    },
    headerText: { flex: 1, gap: layout.space.xs },
    link: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.secondary,
      paddingBottom: layout.space.xs,
    },
    eyebrow: { ...typography.label, color: colors.text.muted },
    title: { ...typography.h1, color: colors.text.primary },
    section: {
      ...typography.label,
      color: colors.text.muted,
      paddingHorizontal: layout.space.xl,
      marginBottom: layout.space.sm,
      marginTop: layout.space.md,
    },
    matchesRow: {
      paddingHorizontal: layout.space.xl,
      gap: layout.space.lg,
      marginBottom: layout.space.lg,
      flexDirection: 'row',
    },
    scroll: { paddingBottom: layout.space['2xl'] },
    matchCard: { alignItems: 'center', width: 72 },
    matchAvatar: {
      width: 56,
      height: 56,
      borderRadius: layout.radius.pill,
      marginBottom: layout.space.xs,
    },
    matchName: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.primary,
      textAlign: 'center',
    },
    matchAction: {
      ...typography.mono,
      fontSize: 10,
      color: colors.text.muted,
      textAlign: 'center',
      marginTop: 2,
    },
    convRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
      paddingVertical: layout.space.lg,
      paddingHorizontal: layout.space.xl,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    convAvatar: { width: 48, height: 48, borderRadius: layout.radius.pill },
    avatarPh: { backgroundColor: colors.border.subtle },
    convText: { flex: 1 },
    convName: { ...typography.bodyMedium, color: colors.text.primary },
    convPreview: {
      ...typography.caption,
      color: colors.text.secondary,
      marginTop: 2,
    },
    unreadBadge: {
      minWidth: 20,
      height: 20,
      borderRadius: layout.radius.pill,
      paddingHorizontal: 6,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.text.primary,
    },
    unreadText: {
      fontSize: 11,
      fontFamily: fonts.sansMedium,
      color: colors.text.inverse,
    },
    emptyMsg: {
      ...typography.body,
      color: colors.text.muted,
      paddingVertical: layout.space.lg,
      paddingHorizontal: layout.space.xl,
    },
    notice: {
      marginHorizontal: layout.space.xl,
      marginBottom: layout.space.md,
      padding: layout.space.lg,
      backgroundColor: colors.bg.elevated,
      borderRadius: layout.radius.md,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    noticeText: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.primary,
    },
    noticeLink: {
      ...typography.caption,
      color: colors.text.secondary,
      marginTop: layout.space.xs,
    },
  });
}
