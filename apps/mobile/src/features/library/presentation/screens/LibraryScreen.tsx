import { useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Image } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { Screen } from '@design-system/components/ScreenHeader';
import { LoadingSkeleton } from '@design-system/components/LoadingSkeleton';
import { EmptyState } from '@design-system/components/EmptyState';
import { IconButton } from '@design-system/components/IconButton';
import { AppIcon, TabIcons } from '@design-system/icons';
import { RequireAuth } from '@features/authentication/presentation/components/RequireAuth';
import { useCollections } from '@features/connect/infrastructure/queries/useConnect';
import { useSavedPosts } from '@features/retention/infrastructure/queries/useRetention';
import { SavedHighlightsRail } from '@features/retention/presentation/components/RetentionHomePanel';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, shadow, fonts, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { NAV } from '@/content/navigationCopy';
import { useSafeGoBack } from '@core/navigation/safe-go-back';
import type { Collection } from '@creaap/types';

function LibraryContent() {
  const router = useRouter();
  const safeBack = useSafeGoBack('/(tabs)/profile');
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { data: collections, isLoading, isError, refetch } = useCollections();
  const { data: savedPosts } = useSavedPosts(8);

  const openCollection = useCallback(
    (collection: Collection) => {
      router.push(`/library/${collection.id}` as Href);
    },
    [router],
  );

  if (isLoading) {
    return (
      <Screen edges={['top', 'bottom']} style={styles.screen}>
        <LibraryHeader onBack={safeBack} onOpportunities={() => router.push('/opportunities')} />
        <LoadingSkeleton variant="list" />
      </Screen>
    );
  }

  if (isError) {
    return (
      <Screen edges={['top', 'bottom']} style={styles.screen}>
        <LibraryHeader onBack={safeBack} onOpportunities={() => router.push('/opportunities')} />
        <EmptyState
          iconName={TabIcons.library}
          title="Error al cargar"
          description="No pudimos cargar tus colecciones. Comprueba la conexión."
          actionLabel="Reintentar"
          onAction={() => refetch()}
        />
      </Screen>
    );
  }

  return (
    <Screen edges={['top', 'bottom']} style={styles.screen}>
      <LibraryHeader onBack={safeBack} onOpportunities={() => router.push('/opportunities')} />

      {!collections?.length && !savedPosts?.data?.length ? (
        <EmptyState
          iconName={TabIcons.library}
          title="Tu biblioteca está vacía"
          description="Toca Guardar en un perfil de Inicio o en una publicación. Todo aparece aquí."
          actionLabel={NAV.goDiscover}
          onAction={() => router.push('/(tabs)/discover')}
        />
      ) : (
        <FlatList
          data={collections ?? []}
          keyExtractor={(c) => c.id}
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            savedPosts?.data?.length ? (
              <SavedHighlightsRail posts={savedPosts.data} />
            ) : null
          }
          ListEmptyComponent={
            !collections?.length ? (
              <Text style={styles.emptyCollections}>
                Usa Guardar en Inicio o en Publicaciones para crear colecciones.
              </Text>
            ) : null
          }
          renderItem={({ item }) => (
            <Pressable style={styles.card} onPress={() => openCollection(item)}>
              <View style={styles.covers}>
                {[0, 1, 2, 3].map((i) => (
                  <View key={i} style={styles.coverCell}>
                    {item.coverUrls[i] ? (
                      <Image source={{ uri: item.coverUrls[i] }} style={styles.coverImg} />
                    ) : (
                      <View style={styles.coverEmpty}>
                        <AppIcon name={TabIcons.image} size={20} color={colors.text.muted} />
                      </View>
                    )}
                  </View>
                ))}
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardMeta}>
                  {item.itemCount} elementos · {item.type.toLowerCase()}
                </Text>
              </View>
            </Pressable>
          )}
        />
      )}
    </Screen>
  );
}

function LibraryHeader({
  onBack,
  onOpportunities,
}: {
  onBack: () => void;
  onOpportunities: () => void;
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <IconButton onPress={onBack} accessibilityLabel="Volver">
          <AppIcon name={TabIcons.back} size={18} />
        </IconButton>
        <Pressable onPress={onOpportunities} hitSlop={8}>
          <Text style={styles.link}>Oportunidades</Text>
        </Pressable>
      </View>
      <View>
        <Text style={styles.eyebrow}>Colecciones</Text>
        <Text style={styles.title}>Biblioteca</Text>
      </View>
    </View>
  );
}

export default function LibraryScreen() {
  return (
    <RequireAuth>
      <LibraryContent />
    </RequireAuth>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.bg.primary,
    },
    header: {
      paddingHorizontal: layout.space.xl,
      paddingTop: layout.space.lg,
      paddingBottom: layout.space.md,
      gap: layout.space.md,
    },
    headerTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    eyebrow: { ...typography.label, color: colors.text.muted },
    title: { ...typography.h1, color: colors.text.primary },
    link: { ...typography.caption, fontFamily: fonts.sansMedium, color: colors.text.secondary },
    list: { padding: layout.space.xl, gap: layout.space.lg, paddingBottom: layout.space['2xl'] },
    emptyCollections: {
      ...typography.body,
      color: colors.text.secondary,
      textAlign: 'center',
      paddingVertical: layout.space.lg,
    },
    card: {
      backgroundColor: colors.bg.elevated,
      borderRadius: layout.radius.md,
      overflow: 'hidden',
      marginBottom: layout.space.lg,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      ...shadow.subtle,
    },
    covers: { flexDirection: 'row', flexWrap: 'wrap', height: 120 },
    coverCell: { width: '50%', height: '50%' },
    coverImg: { width: '100%', height: '100%' },
    coverEmpty: {
      flex: 1,
      backgroundColor: colors.bg.secondary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    cardInfo: { padding: layout.space.lg },
    cardTitle: { ...typography.h3, color: colors.text.primary },
    cardMeta: { ...typography.caption, color: colors.text.secondary, marginTop: 4 },
  });
}
