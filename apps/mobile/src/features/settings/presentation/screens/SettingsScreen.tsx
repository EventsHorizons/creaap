import { useMemo, useCallback, useEffect } from 'react';
import { ScrollView, Text, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import type { Href } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { Screen, ScreenHeader } from '@design-system/components/ScreenHeader';
import { RequireAuth } from '@features/authentication/presentation/components/RequireAuth';
import {
  SettingsGroup,
  SettingsSectionLink,
  SettingsRow,
} from '@features/settings/presentation/components/SettingsList';
import { SETTINGS_SECTIONS } from '@features/settings/presentation/components/settingsConfig';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';
import { useSettingsPreferencesStore } from '@features/settings/infrastructure/state/settingsPreferencesStore';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { SettingsContentFrame } from '@features/settings/presentation/components/SettingsContentFrame';
import { confirmAsync } from '@shared/utils/confirm';

export default function SettingsHubScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const logout = useAuthStore((s) => s.logout);
  const user = useAuthStore((s) => s.user);
  const { hydrate } = useSettingsPreferencesStore();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  const handleLogout = useCallback(async () => {
    const confirmed = await confirmAsync(
      'Cerrar sesiùn',
      'ùSeguro que quieres salir?',
      'Salir',
      'Cancelar',
    );
    if (!confirmed) return;

    queryClient.clear();
    // Navigate immediately; logout clears state first and cleans storage with timeout.
    router.replace('/(auth)/welcome');
    await logout();
  }, [logout, queryClient, router]);

  return (
    <RequireAuth>
      <Screen edges={['top', 'bottom']}>
        <ScreenHeader title="Ajustes" showBack backFallback="/(tabs)/profile" />

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <SettingsContentFrame>
          {user?.profile ? (
            <PressableProfileCard
              displayName={user.profile.displayName}
              username={user.profile.username}
              isVerified={user.profile.isVerified}
              onPress={() => router.push('/settings/account/edit-profile' as Href)}
              colors={colors}
            />
          ) : null}

          <SettingsGroup title="Configuraciùn">
            {SETTINGS_SECTIONS.map((section, index) => (
              <SettingsSectionLink
                key={section.id}
                title={section.title}
                subtitle={section.subtitle}
                icon={section.icon}
                onPress={() => router.push(`/settings/${section.id}` as Href)}
                isLast={index === SETTINGS_SECTIONS.length - 1}
              />
            ))}
          </SettingsGroup>

          <SettingsGroup title="Carrera">
            <SettingsRow
              label="Creaap Pro"
              description="Analytics y herramientas ù Free sigue completo"
              onPress={() => router.push('/premium' as Href)}
              isLast
            />
          </SettingsGroup>

          <SettingsGroup>
            <SettingsRow
              label="Cerrar sesiùn"
              onPress={handleLogout}
              destructive
              showChevron={false}
              isLast
            />
          </SettingsGroup>

          <Text style={styles.version}>Creaap v0.1.0</Text>
          </SettingsContentFrame>
        </ScrollView>
      </Screen>
    </RequireAuth>
  );
}

function PressableProfileCard({
  displayName,
  username,
  isVerified,
  onPress,
  colors,
}: {
  displayName: string;
  username: string;
  isVerified: boolean;
  onPress: () => void;
  colors: ColorPalette;
}) {
  const styles = useMemo(() => createCardStyles(colors), [colors]);

  return (
    <View style={styles.wrap}>
      <SettingsRow
        label={displayName}
        description={`@${username}${isVerified ? ' ∑ Verificado' : ''}`}
        onPress={onPress}
        value="Editar"
      />
    </View>
  );
}

function createCardStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      marginHorizontal: layout.space.xl,
      marginBottom: layout.space.lg,
      borderRadius: layout.radius.md,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      overflow: 'hidden',
    },
  });
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    scroll: {
      paddingBottom: layout.space['2xl'],
    },
    version: {
      ...typography.caption,
      color: colors.text.muted,
      textAlign: 'center',
      paddingTop: layout.space.md,
    },
  });
}
