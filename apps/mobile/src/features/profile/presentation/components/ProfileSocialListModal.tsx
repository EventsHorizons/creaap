import React, { useMemo, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Pressable,
  ActivityIndicator,
  TouchableWithoutFeedback,
} from 'react-native';
import { useRouter } from 'expo-router';
import { AppModal } from '@design-system/components/AppModal';
import Animated from 'react-native-reanimated';
import { useModalEntering } from '@design-system/a11y/entering-motion';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { IconButton } from '@design-system/components/IconButton';
import { AppIcon, TabIcons } from '@design-system/icons';
import { formatCount } from './constants';
import { useFollowers, useFollowing, useCollaborations } from '@features/profile/infrastructure/queries/useSocial';
import type { CollaborationItem, ProfileSummary } from '@creaap/types';

export type SocialListKind = 'followers' | 'following' | 'saved' | 'collaborations';

const TITLES: Record<SocialListKind, string> = {
  followers: 'Seguidores',
  following: 'Seguidos',
  saved: 'Guardados',
  collaborations: 'Colaboraciones',
};

interface ProfileSocialListModalProps {
  visible: boolean;
  kind: SocialListKind | null;
  count: number;
  username: string;
  onClose: () => void;
}

function ProfileRow({
  profile,
  onPress,
  subtitle,
  styles,
  chevronColor,
}: {
  profile: ProfileSummary;
  onPress: () => void;
  subtitle?: string;
  styles: ReturnType<typeof createStyles>;
  chevronColor: string;
}) {
  return (
    <Pressable style={styles.row} onPress={onPress} accessibilityRole="button">
      {profile.avatarUrl ? (
        <Image source={{ uri: profile.avatarUrl }} style={styles.avatar} />
      ) : (
        <View style={[styles.avatar, styles.avatarPh]} />
      )}
      <View style={styles.rowText}>
        <Text style={styles.rowName}>{profile.displayName}</Text>
        <Text style={styles.rowMeta} numberOfLines={1}>
          {subtitle ?? `@${profile.username}`}
          {profile.disciplines[0] ? ` · ${profile.disciplines[0]}` : ''}
        </Text>
      </View>
      <AppIcon name="chevron-forward" size={16} color={chevronColor} />
    </Pressable>
  );
}

export function ProfileSocialListModal({
  visible,
  kind,
  count,
  username,
  onClose,
}: ProfileSocialListModalProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const modalEntering = useModalEntering();
  const router = useRouter();

  const isFollowers = kind === 'followers';
  const isFollowing = kind === 'following';
  const isCollabs = kind === 'collaborations';

  const followersQuery = useFollowers(username, visible && isFollowers);
  const followingQuery = useFollowing(username, visible && isFollowing);
  const collabsQuery = useCollaborations(username, visible && isCollabs);

  const activeQuery = isFollowers ? followersQuery : isFollowing ? followingQuery : null;
  const profiles = activeQuery?.data?.pages.flatMap((p) => p.data) ?? [];
  const collabs = collabsQuery.data?.data ?? [];

  const openProfile = useCallback(
    (uname: string) => {
      onClose();
      router.push(`/profile/${uname}`);
    },
    [onClose, router],
  );

  if (!kind) return null;

  const title = TITLES[kind];

  const renderProfile = ({ item }: { item: ProfileSummary }) => (
    <ProfileRow
      profile={item}
      onPress={() => openProfile(item.username)}
      styles={styles}
      chevronColor={colors.text.tertiary}
    />
  );

  const renderCollab = ({ item }: { item: CollaborationItem }) => {
    if (!item.partner) return null;
    const statusLabel =
      item.status === 'PENDING' ? 'Pendiente' : item.status === 'ACCEPTED' ? 'Activa' : item.status;
    return (
      <ProfileRow
        profile={item.partner}
        onPress={() => openProfile(item.partner!.username)}
        subtitle={item.message ?? statusLabel}
        styles={styles}
        chevronColor={colors.text.tertiary}
      />
    );
  };

  return (
    <AppModal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View entering={modalEntering.backdrop} style={styles.backdrop} />
      </TouchableWithoutFeedback>
      <Animated.View entering={modalEntering.sheet} style={styles.sheet}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.count}>{formatCount(count)}</Text>
          </View>
          <IconButton onPress={onClose} accessibilityLabel="Cerrar">
            <AppIcon name={TabIcons.close} size={18} />
          </IconButton>
        </View>

        {kind === 'saved' ? (
          <Text style={styles.hint}>
            Tus referencias guardadas están en la pestaña Guardados del perfil y en Colecciones.
          </Text>
        ) : isCollabs ? (
          collabsQuery.isLoading ? (
            <ActivityIndicator style={styles.loader} color={colors.text.secondary} />
          ) : collabs.length === 0 ? (
            <Text style={styles.hint}>Aún no hay colaboraciones activas.</Text>
          ) : (
            <FlatList
              data={collabs}
              keyExtractor={(item) => item.id}
              renderItem={renderCollab}
              style={styles.list}
              contentContainerStyle={styles.listContent}
            />
          )
        ) : activeQuery?.isLoading ? (
          <ActivityIndicator style={styles.loader} color={colors.text.secondary} />
        ) : profiles.length === 0 ? (
          <Text style={styles.hint}>Aún no hay personas en esta lista.</Text>
        ) : (
          <FlatList
            data={profiles}
            keyExtractor={(item) => item.id}
            renderItem={renderProfile}
            style={styles.list}
            contentContainerStyle={styles.listContent}
            onEndReached={() => activeQuery?.hasNextPage && activeQuery.fetchNextPage()}
            onEndReachedThreshold={0.4}
            ListFooterComponent={
              activeQuery?.isFetchingNextPage ? (
                <ActivityIndicator style={styles.loader} color={colors.text.secondary} />
              ) : null
            }
          />
        )}
      </Animated.View>
    </AppModal>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: colors.bg.overlay,
    },
    sheet: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      maxHeight: '72%',
      borderTopLeftRadius: layout.radius.md,
      borderTopRightRadius: layout.radius.md,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      paddingBottom: layout.space['2xl'],
    },
    header: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      padding: layout.space.lg,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    title: {
      ...typography.h3,
      color: colors.text.primary,
    },
    count: {
      ...typography.caption,
      color: colors.text.secondary,
      marginTop: 2,
    },
    hint: {
      ...typography.body,
      color: colors.text.secondary,
      lineHeight: 22,
      padding: layout.space.lg,
    },
    list: { flexGrow: 0 },
    listContent: { paddingBottom: layout.space.md },
    loader: { padding: layout.space.lg },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
      paddingHorizontal: layout.space.lg,
      paddingVertical: layout.space.md,
    },
    avatar: { width: 44, height: 44, borderRadius: 22 },
    avatarPh: { backgroundColor: colors.border.subtle },
    rowText: { flex: 1 },
    rowName: {
      ...typography.bodyMedium,
      color: colors.text.primary,
    },
    rowMeta: {
      ...typography.caption,
      color: colors.text.secondary,
      marginTop: 2,
    },
  });
}
