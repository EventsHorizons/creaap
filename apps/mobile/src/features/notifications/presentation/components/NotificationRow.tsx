import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { AppIcon, type AppIconName } from '@design-system/icons';
import { Button } from '@design-system/components/Button';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, hairlineWidth, fonts, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import type { NotificationItem } from '@creaap/types';
import { useRespondCollaboration } from '@features/connect/infrastructure/queries/useCollaborations';

type Props = {
  item: NotificationItem;
  unread?: boolean;
  timeLabel?: string;
  onPress: () => void;
  onMarkRead?: () => void;
};

function notificationMeta(type: string): {
  icon: AppIconName;
  accent: 'default' | 'collab' | 'social' | 'match';
  kindLabel?: string;
} {
  switch (type) {
    case 'FOLLOW':
      return { icon: 'user-plus', accent: 'social', kindLabel: 'Nuevo seguidor' };
    case 'LIKE':
      return { icon: 'heart', accent: 'social', kindLabel: 'Me gusta' };
    case 'COMMENT':
      return { icon: 'message-circle', accent: 'social', kindLabel: 'Comentario' };
    case 'COLLABORATION':
      return { icon: 'handshake', accent: 'collab', kindLabel: 'Colaboración' };
    case 'MATCH':
      return { icon: 'sparkles', accent: 'match', kindLabel: 'Match' };
    default:
      return { icon: 'bell', accent: 'default' };
  }
}

export function NotificationRow({ item, unread, timeLabel, onPress, onMarkRead }: Props) {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const respond = useRespondCollaboration();
  const meta = notificationMeta(item.type);
  const data = item.data ?? {};
  const username = typeof data.username === 'string' ? data.username : null;
  const collaborationId = typeof data.collaborationId === 'string' ? data.collaborationId : null;
  const isCollabInvite = item.type === 'COLLABORATION' && Boolean(collaborationId);

  const openProfile = () => {
    onMarkRead?.();
    if (username) router.push(`/profile/${username}`);
    else onPress();
  };

  const handleAcceptCollab = () => {
    if (!collaborationId) return;
    onMarkRead?.();
    respond.mutate({ id: collaborationId, action: 'accept' });
  };

  const handleDeclineCollab = () => {
    if (!collaborationId) return;
    onMarkRead?.();
    respond.mutate({ id: collaborationId, action: 'decline' });
  };

  const accentBg =
    meta.accent === 'collab'
      ? `${colors.text.primary}12`
      : meta.accent === 'match'
        ? `${colors.text.primary}10`
        : colors.bg.elevated;

  return (
    <Pressable
      style={[styles.row, unread && styles.rowUnread]}
      onPress={isCollabInvite ? undefined : onPress}
      accessibilityRole="button"
    >
      <View style={[styles.iconWrap, { backgroundColor: accentBg }]}>
        <AppIcon name={meta.icon} size={17} color={colors.text.primary} />
      </View>

      <View style={styles.body}>
        {meta.kindLabel ? (
          <Text style={styles.kind}>{meta.kindLabel}</Text>
        ) : null}
        <Text style={styles.title}>{item.title}</Text>
        {item.body ? (
          <Text style={styles.subtitle} numberOfLines={2}>
            {item.body}
          </Text>
        ) : null}

        {isCollabInvite ? (
          <View style={styles.actions}>
            <Button
              title="Aceptar"
              variant="primary"
              onPress={handleAcceptCollab}
              loading={respond.isPending}
              style={styles.actionBtn}
            />
            <Pressable
              onPress={handleDeclineCollab}
              style={styles.declineBtn}
              accessibilityRole="button"
              accessibilityLabel="Rechazar colaboración"
            >
              <Text style={styles.declineText}>Rechazar</Text>
            </Pressable>
            {username ? (
              <Pressable onPress={openProfile} style={styles.linkBtn} accessibilityRole="button">
                <Text style={styles.linkText}>Ver perfil</Text>
              </Pressable>
            ) : null}
          </View>
        ) : item.type === 'FOLLOW' && username ? (
          <Pressable onPress={openProfile} style={styles.linkBtn} accessibilityRole="button">
            <Text style={styles.linkText}>Ver perfil · Seguir también</Text>
          </Pressable>
        ) : item.type === 'COLLABORATION' ? (
          <Pressable
            onPress={() => {
              onMarkRead?.();
              router.push('/collaborations' as Href);
            }}
            style={styles.linkBtn}
            accessibilityRole="button"
          >
            <Text style={styles.linkText}>Ver colaboraciones</Text>
          </Pressable>
        ) : item.type === 'MATCH' && username ? (
          <Pressable
            onPress={() => {
              onMarkRead?.();
              router.push(`/profile/${username}`);
            }}
            style={styles.linkBtn}
            accessibilityRole="button"
          >
            <Text style={styles.linkText}>Ver perfil · Enviar mensaje</Text>
          </Pressable>
        ) : null}
        {timeLabel ? <Text style={styles.time}>{timeLabel}</Text> : null}
      </View>

      {unread ? <View style={styles.dot} /> : null}
    </Pressable>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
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
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    body: { flex: 1, gap: 4 },
    kind: {
      ...typography.caption,
      fontFamily: fonts.sansSemiBold,
      color: colors.text.tertiary,
      textTransform: 'uppercase',
      letterSpacing: 0.4,
      fontSize: 10,
    },
    title: {
      ...typography.bodyMedium,
      color: colors.text.primary,
      lineHeight: 20,
    },
    subtitle: {
      ...typography.body,
      fontSize: 13,
      color: colors.text.secondary,
      lineHeight: 18,
    },
    actions: {
      marginTop: layout.space.sm,
      gap: layout.space.sm,
    },
    actionBtn: {
      alignSelf: 'flex-start',
      minWidth: 120,
    },
    declineBtn: {
      paddingVertical: layout.space.xs,
    },
    declineText: {
      ...typography.bodyMedium,
      fontSize: 14,
      color: colors.text.secondary,
    },
    linkBtn: {
      paddingVertical: layout.space.xs,
    },
    linkText: {
      ...typography.bodyMedium,
      fontSize: 14,
      color: colors.text.primary,
    },
    time: {
      ...typography.caption,
      color: colors.text.tertiary,
      marginTop: 2,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: colors.text.primary,
      marginTop: 6,
    },
  });
}
