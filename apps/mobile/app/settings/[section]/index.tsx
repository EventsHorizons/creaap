import { useMemo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, ScreenHeader } from '@/components/ui/ScreenHeader';
import { RequireAuth } from '@/components/auth/RequireAuth';
import { EmptyState } from '@/components/ui/EmptyState';
import { SettingsSectionItems } from '@/components/settings/SettingsSectionItems';
import { getSettingsSection } from '@/components/settings/settingsConfig';
import type { Href } from 'expo-router';
import { spacing } from '@/theme';

export default function SettingsSectionScreen() {
  const router = useRouter();
  const { section: sectionId } = useLocalSearchParams<{ section: string }>();
  const section = getSettingsSection(sectionId ?? '');

  const styles = useMemo(
    () =>
      StyleSheet.create({
        scroll: { paddingBottom: spacing['2xl'], paddingTop: spacing.sm },
      }),
    [],
  );

  if (!section) {
    return (
      <RequireAuth>
        <Screen edges={['top', 'bottom']}>
          <ScreenHeader title="Ajustes" showBack backFallback={'/settings' as Href} />
          <EmptyState
            title="Sección no encontrada"
            description="Este apartado de ajustes no existe o fue movido."
            actionLabel="Volver a Ajustes"
            onAction={() => router.push('/settings' as Href)}
          />
        </Screen>
      </RequireAuth>
    );
  }

  return (
    <RequireAuth>
      <Screen edges={['top', 'bottom']}>
        <ScreenHeader
          title={section.title}
          subtitle={section.subtitle}
          showBack
          backFallback={'/settings' as Href}
        />
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <SettingsSectionItems section={section} />
        </ScrollView>
      </Screen>
    </RequireAuth>
  );
}
