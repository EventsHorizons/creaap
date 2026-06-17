import { useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Image } from 'react-native';
import { useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { Screen, ScreenHeader } from '@/components/ui/ScreenHeader';
import { RequireAuth } from '@/components/auth/RequireAuth';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { AppIcon, TabIcons } from '@/components/ui/Icon';
import { useCollectionDetail } from '@/hooks/useConnect';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, hairlineWidth } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import type { CollectionItemDetail } from '@creaap/types';

function CollectionDetailContent() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { data: collection, isLoading, isError, refetch } = useCollectionDetail(id);

  const openItem = useCallback(
    (item: CollectionItemDetail) => {
      if (item.postId) {
        router.push(`/post/${item.postId}` as Href);
        return;
      }
      if (item.profile?.username) {
        router.push(`/profile/${item.profile.username}`);
      }
    },
    [router],
  );

  if (isLoading) {
    return (
      <Screen edges={['top', 'bottom']}>
        <ScreenHeader title="Colección" showBack backFallback={'/library' as Href} />
        <LoadingSkeleton variant="list" />
      </Screen>
    );
  }

  if (isError || !collection) {
    return (
      <Screen edges={['top', 'bottom']}>
        <ScreenHeader title="Colección" showBack backFallback={'/library' as Href} />
        <EmptyState
          iconName={TabIcons.library}
          title="Error al cargar"
          description="No pudimos cargar esta colección."
          actionLabel="Reintentar"
          onAction={() => refetch()}
        />
      </Screen>
    );
  }

  return (
    <Screen edges={['top', 'bottom']} style={styles.screen}>
      <ScreenHeader
        title={collection.title}
        subtitle={`${collection.itemCount} elementos · ${collection.type.toLowerCase()}`}
        showBack
        backFallback={'/library' as Href}
      />
      {collection.items.length === 0 ? (
        <EmptyState
          iconName={TabIcons.library}
          title="Colección vacía"
          description="Guarda perfiles o publicaciones para verlos aquí."
          actionLabel="Ir a Inicio"
          onAction={() => router.push('/(tabs)/discover')}
        />
      ) : (
        <FlatList
          data={collection.items}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Pressable style={styles.itemRow} onPress={() => openItem(item)}>
              {item.mediaUrl ? (
                <Image source={{ uri: item.mediaUrl }} style={styles.thumb} />
              ) : (
                <View style={[styles.thumb, styles.thumbEmpty]}>
                  <AppIcon name={TabIcons.image} size={20} color={colors.text.tertiary} />
                </View>
              )}
              <View style={styles.itemBody}>
                <Text style={styles.itemTitle} numberOfLines={2}>
                  {item.post?.title ??
                    item.profile?.displayName ??
                    (item.postId ? 'Publicación' : 'Perfil creativo')}
                </Text>
                <Text style={styles.itemMeta} numberOfLines={1}>
                  {item.post?.authorUsername
                    ? `@${item.post.authorUsername}`
                    : item.profile?.username
                      ? `@${item.profile.username}`
                      : 'Guardado'}
                </Text>
              </View>
              <AppIcon name="chevron-forward" size={16} color={colors.text.tertiary} />
            </Pressable>
          )}
        />
      )}
    </Screen>
  );
}

export default function CollectionDetailScreen() {
  return (
    <RequireAuth>
      <CollectionDetailContent />
    </RequireAuth>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.bg.primary },
    list: { padding: spacing.lg, gap: spacing.sm, paddingBottom: spacing['2xl'] },
    itemRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      padding: spacing.md,
      borderRadius: radius.lg,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    thumb: { width: 56, height: 56, borderRadius: radius.md },
    thumbEmpty: {
      backgroundColor: colors.bg.secondary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    itemBody: { flex: 1, gap: 2 },
    itemTitle: { ...typography.bodyMedium, color: colors.text.primary },
    itemMeta: { ...typography.caption, color: colors.text.secondary },
  });
}
