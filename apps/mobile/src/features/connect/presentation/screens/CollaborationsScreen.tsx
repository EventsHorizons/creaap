import { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Image, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, ScreenHeader } from '@design-system/components/ScreenHeader';
import { LoadingSkeleton } from '@design-system/components/LoadingSkeleton';
import { EmptyState } from '@design-system/components/EmptyState';
import { Button } from '@design-system/components/Button';
import { RequireAuth } from '@features/authentication/presentation/components/RequireAuth';
import { useCollaborationInbox, useRespondCollaboration } from '@features/connect/infrastructure/queries/useCollaborations';
import { useStartConversation } from '@features/connect/infrastructure/queries/useChatActions';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, fonts, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import type { CollaborationItem } from '@creaap/types';
import { NAV } from '@/content/navigationCopy';
import { TabIcons } from '@design-system/icons';

function CollaborationsContent() {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { data, isLoading, refetch, isRefetching } = useCollaborationInbox();
  const respond = useRespondCollaboration();
  const startConversation = useStartConversation();

  const pendingReceived = data?.received.filter((r) => r.status === 'PENDING') ?? [];
  const pendingSent = data?.sent.filter((r) => r.status === 'PENDING') ?? [];
  const accepted = [...(data?.received ?? []), ...(data?.sent ?? [])].filter(
    (r) => r.status === 'ACCEPTED',
  );

  const sections = [
    ...(pendingReceived.length
      ? [{ id: 'received', title: 'Solicitudes recibidas', items: pendingReceived }]
      : []),
    ...(pendingSent.length ? [{ id: 'sent', title: 'Enviadas', items: pendingSent }] : []),
    ...(accepted.length ? [{ id: 'accepted', title: 'Aceptadas', items: accepted }] : []),
  ];

  const flatData = sections.flatMap((s) => [
    { kind: 'header' as const, id: `h-${s.id}`, title: s.title },
    ...s.items.map((item) => ({ kind: 'item' as const, id: item.id, item, section: s.id })),
  ]);

  if (isLoading) {
    return (
      <Screen edges={['top']}>
        <ScreenHeader title="Colaboraciones" showBack backFallback="/(tabs)/connect" />
        <LoadingSkeleton variant="list" />
      </Screen>
    );
  }

  const isEmpty = flatData.length === 0;

  return (
    <Screen edges={['top']}>
      <ScreenHeader
        title="Colaboraciones"
        subtitle="Acepta, rechaza o cancela propuestas"
        showBack
        backFallback="/(tabs)/connect"
      />

      {isEmpty ? (
        <EmptyState
          iconName={TabIcons.people}
          title="Sin solicitudes"
          description="Propón colaboración desde un perfil o acepta las que recibas aquí."
          actionLabel={NAV.goDiscover}
          onAction={() => router.push('/(tabs)/discover')}
        />
      ) : (
        <FlatList
          data={flatData}
          keyExtractor={(row) => row.id}
          refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={() => refetch()} />}
          contentContainerStyle={styles.list}
          renderItem={({ item: row }) => {
            if (row.kind === 'header') {
              return <Text style={styles.section}>{row.title}</Text>;
            }
            const item = row.item;
            const isReceived = row.section === 'received';
            const isSent = row.section === 'sent';
            const isPending = item.status === 'PENDING';

            return (
              <View style={styles.card}>
                <Pressable
                  style={styles.cardHeader}
                  onPress={() =>
                    item.partner?.username && router.push(`/profile/${item.partner.username}`)
                  }
                >
                  {item.partner?.avatarUrl ? (
                    <Image source={{ uri: item.partner.avatarUrl }} style={styles.avatar} />
                  ) : (
                    <View style={[styles.avatar, styles.avatarPh]} />
                  )}
                  <View style={styles.cardText}>
                    <Text style={styles.name}>{item.partner?.displayName ?? 'Creativo'}</Text>
                    <Text style={styles.meta}>
                      {item.partner?.disciplines[0] ?? 'Colaboración'} · {statusLabel(item.status)}
                    </Text>
                  </View>
                </Pressable>

                {isPending && isReceived ? (
                  <View style={styles.actions}>
                    <Button
                      title="Aceptar"
                      variant="primary"
                      onPress={() => respond.mutate({ id: item.id, action: 'accept' })}
                      loading={respond.isPending}
                      style={styles.actionBtn}
                    />
                    <Button
                      title="Rechazar"
                      variant="outline"
                      onPress={() => respond.mutate({ id: item.id, action: 'decline' })}
                      style={styles.actionBtn}
                    />
                  </View>
                ) : null}

                {isPending && isSent ? (
                  <Button
                    title="Cancelar solicitud"
                    variant="ghost"
                    onPress={() => respond.mutate({ id: item.id, action: 'cancel' })}
                    loading={respond.isPending}
                  />
                ) : null}

                {item.status === 'ACCEPTED' && item.partner?.username ? (
                  <View style={styles.actions}>
                    <Button
                      title="Enviar mensaje"
                      variant="primary"
                      onPress={() => {
                        if (item.partner?.userId) {
                          startConversation.mutate({
                            otherUserId: item.partner.userId,
                            displayName: item.partner.displayName,
                          });
                        }
                      }}
                      loading={startConversation.isPending}
                      style={styles.actionBtn}
                    />
                    <Button
                      title="Ver perfil"
                      variant="secondary"
                      onPress={() => router.push(`/profile/${item.partner!.username}`)}
                      style={styles.actionBtn}
                    />
                  </View>
                ) : null}
              </View>
            );
          }}
        />
      )}
    </Screen>
  );
}

function statusLabel(status: CollaborationItem['status']) {
  switch (status) {
    case 'PENDING':
      return 'Pendiente';
    case 'ACCEPTED':
      return 'Aceptada';
    case 'DECLINED':
      return 'Rechazada';
    case 'CANCELLED':
      return 'Cancelada';
    default:
      return status;
  }
}

export default function CollaborationsScreen() {
  return (
    <RequireAuth>
      <CollaborationsContent />
    </RequireAuth>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    list: { padding: layout.space.xl, paddingBottom: layout.space['2xl'], gap: layout.space.sm },
    section: {
      ...typography.label,
      color: colors.text.muted,
      marginTop: layout.space.md,
      marginBottom: layout.space.xs,
    },
    card: {
      padding: layout.space.lg,
      borderRadius: layout.radius.md,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      gap: layout.space.md,
      marginBottom: layout.space.sm,
    },
    cardHeader: { flexDirection: 'row', alignItems: 'center', gap: layout.space.md },
    avatar: { width: 48, height: 48, borderRadius: 24 },
    avatarPh: { backgroundColor: colors.border.subtle },
    cardText: { flex: 1, gap: 2 },
    name: { ...typography.bodyMedium, color: colors.text.primary },
    meta: { ...typography.caption, color: colors.text.secondary },
    actions: { flexDirection: 'row', gap: layout.space.sm },
    actionBtn: { flex: 1 },
  });
}
