import { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/ScreenHeader';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { IconButton } from '@/components/ui/IconButton';
import { AppIcon, TabIcons } from '@/components/ui/Icon';
import { RequireAuth } from '@/components/auth/RequireAuth';
import { useCollections } from '@/hooks/useConnect';
import { useSavedPosts } from '@/hooks/useRetention';
import { SavedHighlightsRail } from '@/components/retention/RetentionHomePanel';
import { useAuthStore } from '@/stores/authStore';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, shadow, fonts } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { NAV } from '@/content/navigationCopy';
import { useSafeGoBack } from '@/navigation/safeGoBack';

function LibraryContent() {
  const router = useRouter();
  const safeBack = useSafeGoBack('/(tabs)/profile');
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { data: collections, isLoading, isError, refetch } = useCollections();
  const { data: savedPosts } = useSavedPosts(8);
  const user = useAuthStore((s) => s.user);

  if (isLoading) {
    return (
      <Screen edges={['top', 'bottom']} style={styles.screen}>
        <LibraryHeader
          onBack={safeBack}
          onOpportunities={() => router.push('/opportunities')}
          onProfile={user?.profile ? () => router.push(`/profile/${user.profile!.username}`) : undefined}
        />
        <LoadingSkeleton variant="list" />
      </Screen>
    );
  }

  if (isError) {
    return (
      <Screen edges={['top', 'bottom']} style={styles.screen}>
        <LibraryHeader
          onBack={safeBack}
          onOpportunities={() => router.push('/opportunities')}
          onProfile={user?.profile ? () => router.push(`/profile/${user.profile!.username}`) : undefined}
        />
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
      <LibraryHeader
        onBack={safeBack}
        onOpportunities={() => router.push('/opportunities')}
        onProfile={user?.profile ? () => router.push(`/profile/${user.profile!.username}`) : undefined}
      />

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
            <View style={styles.card}>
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
            </View>
          )}
        />
      )}
    </Screen>
  );
}

function LibraryHeader({
  onBack,
  onOpportunities,
  onProfile,
}: {
  onBack: () => void;
  onOpportunities: () => void;
  onProfile?: () => void;
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <IconButton onPress={onBack} accessibilityLabel="Volver">
          <AppIcon name={TabIcons.back} size={18} />
        </IconButton>
        <View style={styles.headerLinks}>
          <Pressable onPress={onOpportunities} hitSlop={8}>
            <Text style={styles.link}>Oportunidades</Text>
          </Pressable>
          {onProfile ? (
            <Pressable onPress={onProfile} hitSlop={8}>
              <Text style={styles.link}>Mi perfil</Text>
            </Pressable>
          ) : null}
        </View>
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
      paddingHorizontal: spacing.xl,
      paddingTop: spacing.lg,
      paddingBottom: spacing.md,
      gap: spacing.md,
    },
    headerTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    eyebrow: { ...typography.label, color: colors.text.muted },
    title: { ...typography.h1, color: colors.text.primary },
    headerLinks: { flexDirection: 'row', gap: spacing.lg },
    link: { ...typography.caption, fontFamily: fonts.medium, color: colors.text.secondary },
    list: { padding: spacing.xl, gap: spacing.lg, paddingBottom: spacing['2xl'] },
    emptyCollections: {
      ...typography.body,
      color: colors.text.secondary,
      textAlign: 'center',
      paddingVertical: spacing.lg,
    },
    card: {
      backgroundColor: colors.bg.elevated,
      borderRadius: radius['2xl'],
      overflow: 'hidden',
      marginBottom: spacing.lg,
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
    cardInfo: { padding: spacing.lg },
    cardTitle: { ...typography.h3, color: colors.text.primary },
    cardMeta: { ...typography.caption, color: colors.text.secondary, marginTop: 4 },
  });
}
