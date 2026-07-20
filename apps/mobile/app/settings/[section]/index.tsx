import { useMemo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, ScreenHeader } from '@design-system/components/ScreenHeader';
import { RequireAuth } from '@features/authentication/presentation/components/RequireAuth';
import { EmptyState } from '@design-system/components/EmptyState';
import { SettingsSectionItems } from '@features/settings/presentation/components/SettingsSectionItems';
import { getSettingsSection } from '@features/settings/presentation/components/settingsConfig';
import type { Href } from 'expo-router';
import { SettingsContentFrame } from '@features/settings/presentation/components/SettingsContentFrame';
import { layout } from '@design-system/theme';

export default function SettingsSectionScreen() {
  const router = useRouter();
  const { section: sectionId } = useLocalSearchParams<{ section: string }>();
  const section = getSettingsSection(sectionId ?? '');

  const styles = useMemo(
    () =>
      StyleSheet.create({
        scroll: { paddingBottom: layout.space['2xl'], paddingTop: layout.space.sm },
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
          <SettingsContentFrame>
            <SettingsSectionItems section={section} />
          </SettingsContentFrame>
        </ScrollView>
      </Screen>
    </RequireAuth>
  );
}
