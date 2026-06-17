import { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeGoBack } from '@/navigation/safeGoBack';
import { Screen, ScreenHeader } from '@/components/ui/ScreenHeader';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { useOpportunities } from '@/hooks/useNotifications';
import { RequireAuth } from '@/components/auth/RequireAuth';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, shadow, fonts } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';

export default function OpportunitiesScreen() {
  return (
    <RequireAuth>
      <OpportunitiesContent />
    </RequireAuth>
  );
}

function OpportunitiesContent() {
  const router = useRouter();
  const goBack = useSafeGoBack('/(tabs)/connect');
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { data, isLoading, isError, refetch } = useOpportunities();

  if (isLoading) {
    return (
      <Screen>
        <ScreenHeader title="Oportunidades" showBack backFallback="/(tabs)/connect" />
        <LoadingSkeleton variant="list" />
      </Screen>
    );
  }

  if (isError) {
    return (
      <Screen>
        <ScreenHeader title="Oportunidades" showBack backFallback="/(tabs)/connect" />
        <EmptyState
          title="Error al cargar"
          description="No pudimos cargar las oportunidades."
          actionLabel="Reintentar"
          onAction={() => refetch()}
        />
      </Screen>
    );
  }

  if (!data?.length) {
    return (
      <Screen>
        <ScreenHeader title="Oportunidades" showBack backFallback="/(tabs)/connect" />
        <EmptyState
          title="Sin oportunidades aún"
          description="Briefs, convocatorias y proyectos abiertos aparecerán aquí cuando estén disponibles."
          actionLabel="Volver"
          onAction={goBack}
        />
      </Screen>
    );
  }

  return (
    <Screen edges={['top', 'bottom']}>
      <ScreenHeader title="Oportunidades" showBack backFallback="/(tabs)/connect" />
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.type}>{item.type}</Text>
            <Text style={styles.cardTitle}>{item.title ?? 'Sin título'}</Text>
            {item.body ? <Text style={styles.body}>{item.body}</Text> : null}
            {item.author ? (
              <Pressable onPress={() => router.push(`/profile/${item.author!.username}`)}>
                <Text style={styles.author}>Por {item.author.displayName}</Text>
              </Pressable>
            ) : null}
          </View>
        )}
      />
    </Screen>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    list: { padding: spacing.xl, paddingBottom: spacing['2xl'] },
    card: {
      backgroundColor: colors.bg.elevated,
      borderRadius: radius['2xl'],
      padding: spacing.lg,
      marginBottom: spacing.lg,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      ...shadow.subtle,
    },
    type: { ...typography.label, color: colors.text.muted },
    cardTitle: { ...typography.h3, color: colors.text.primary, marginTop: spacing.xs },
    body: { ...typography.body, fontSize: 14, color: colors.text.secondary, marginTop: spacing.sm },
    author: {
      ...typography.caption,
      fontFamily: fonts.medium,
      color: colors.text.secondary,
      marginTop: spacing.md,
    },
  });
}
