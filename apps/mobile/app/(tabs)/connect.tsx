import { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { Screen } from '@/components/ui/ScreenHeader';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { AppIcon, TabIcons } from '@/components/ui/Icon';
import { useMatches, useConversations } from '@/hooks/useConnect';
import { useStartConversation } from '@/hooks/useChatActions';
import { useTabUnreadNotifications } from '@/components/tabs/TabDataProvider';
import { useTabFocused } from '@/hooks/useTabFocused';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, fonts } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { NAV } from '@/content/navigationCopy';

export default function ConnectScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const isFocused = useTabFocused();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { data: matches, isLoading: loadingMatches, isError: matchesError, refetch: refetchMatches } = useMatches(isFocused);
  const {
    data: conversations,
    isLoading: loadingConversations,
    isError: conversationsError,
    refetch: refetchConversations,
  } = useConversations(isFocused);
  const unreadNotifications = useTabUnreadNotifications();
  const startConversation = useStartConversation();

  const isLoading = loadingMatches || loadingConversations;
  const isError = matchesError || conversationsError;

  if (isLoading) {
    return (
      <Screen edges={['top']}>
        <ConnectHeader />
        <LoadingSkeleton variant="list" />
      </Screen>
    );
  }

  if (isError) {
    return (
      <Screen edges={['top']}>
        <ConnectHeader />
        <EmptyState
          iconName={TabIcons.people}
          title="Error al cargar"
          description="No pudimos cargar tus conexiones."
          actionLabel="Reintentar"
          onAction={() => {
            refetchMatches();
            refetchConversations();
          }}
        />
      </Screen>
    );
  }

  const hasContent = (matches?.length ?? 0) > 0 || (conversations?.length ?? 0) > 0;

  if (!hasContent) {
    return (
      <Screen edges={['top']}>
        <ConnectHeader />
        <EmptyState
          iconName={TabIcons.people}
          title="Aún no tienes conexiones"
          description="En Inicio, desliza a la derecha en perfiles que te interesen. Si hay match, podéis hablar y colaborar."
          actionLabel={NAV.goDiscover}
          onAction={() => router.push('/(tabs)/discover')}
        />
      </Screen>
    );
  }

  return (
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

        {matches && matches.length > 0 ? (
          <>
            <Text style={styles.section}>Tus matches</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.matchesRow}
            >
              {matches.map((item) => (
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
                    } else if (item.user?.username) router.push(`/profile/${item.user.username}`);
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
        {(conversations ?? []).length === 0 ? (
          <Text style={styles.emptyMsg}>Toca un match para enviar el primer mensaje</Text>
        ) : (
          (conversations ?? []).map((item) => (
            <Pressable key={item.id} style={styles.convRow} onPress={() => {
              const name = item.participant?.displayName ?? 'Chat';
              router.push(`/chat/${item.id}?title=${encodeURIComponent(name)}`);
            }}>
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
      paddingHorizontal: spacing.xl,
      paddingTop: spacing.lg,
      paddingBottom: spacing.md,
      gap: spacing.xs,
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: spacing.md,
    },
    headerText: { flex: 1, gap: spacing.xs },
    link: {
      ...typography.caption,
      fontFamily: fonts.medium,
      color: colors.text.secondary,
      paddingBottom: 4,
    },
    eyebrow: { ...typography.label, color: colors.text.muted },
    title: { ...typography.h1, color: colors.text.primary },
    section: {
      ...typography.label,
      color: colors.text.muted,
      paddingHorizontal: spacing.xl,
      marginBottom: spacing.sm,
      marginTop: spacing.md,
    },
    matchesRow: { paddingHorizontal: spacing.xl, gap: spacing.lg, marginBottom: spacing.lg, flexDirection: 'row' },
    scroll: { paddingBottom: spacing['2xl'] },
    matchCard: { alignItems: 'center', width: 72 },
    matchAvatar: { width: 56, height: 56, borderRadius: 28, marginBottom: 4 },
    matchName: { ...typography.caption, fontFamily: fonts.medium, color: colors.text.primary, textAlign: 'center' },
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
      gap: spacing.md,
      paddingVertical: spacing.lg,
      paddingHorizontal: spacing.xl,
      borderBottomWidth: 1,
      borderBottomColor: colors.border.subtle,
    },
    convAvatar: { width: 48, height: 48, borderRadius: 24 },
    avatarPh: { backgroundColor: colors.border.subtle },
    convText: { flex: 1 },
    convName: { ...typography.bodyMedium, color: colors.text.primary },
    convPreview: { ...typography.caption, color: colors.text.secondary, marginTop: 2 },
    unreadBadge: {
      minWidth: 20,
      height: 20,
      borderRadius: 10,
      paddingHorizontal: 6,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.text.primary,
    },
    unreadText: {
      fontSize: 11,
      fontFamily: fonts.medium,
      color: colors.text.inverse,
    },
    emptyMsg: {
      ...typography.body,
      color: colors.text.muted,
      paddingVertical: spacing.lg,
      paddingHorizontal: spacing.xl,
    },
    notice: {
      marginHorizontal: spacing.xl,
      marginBottom: spacing.md,
      padding: spacing.lg,
      backgroundColor: colors.bg.elevated,
      borderRadius: radius.xl,
      borderWidth: 1,
      borderColor: colors.border.subtle,
    },
    noticeText: { ...typography.caption, fontFamily: fonts.medium, color: colors.text.primary },
    noticeLink: {
      ...typography.caption,
      color: colors.text.secondary,
      marginTop: spacing.xs,
    },
    sectionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingRight: spacing.xl,
    },
    sectionLink: {
      ...typography.caption,
      color: colors.text.secondary,
    },
    notifRow: {
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.border.subtle,
    },
    notifTitle: { ...typography.bodyMedium, color: colors.text.primary, fontSize: 14 },
    notifBody: { ...typography.caption, color: colors.text.secondary },
  });
}
