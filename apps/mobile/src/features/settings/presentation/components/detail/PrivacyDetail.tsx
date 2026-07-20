import { useMemo, useCallback } from 'react';
import { ScrollView, Text, StyleSheet, Alert } from 'react-native';
import { SettingsGroup, SettingsRow } from '@features/settings/presentation/components/SettingsList';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';
import { useSettingsPreferencesStore } from '@features/settings/infrastructure/state/settingsPreferencesStore';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';

type PrivacyVariant =
  | 'account-visibility'
  | 'followers-control'
  | 'messages'
  | 'content-visibility';

const FOLLOW_OPTIONS = [
  { id: 'everyone' as const, label: 'Todos', description: 'Cualquiera puede seguirte' },
  { id: 'approved' as const, label: 'Con aprobación', description: 'Tú apruebas cada solicitud' },
  { id: 'nobody' as const, label: 'Nadie', description: 'No aceptas nuevos seguidores' },
];

const MESSAGE_OPTIONS = [
  { id: 'everyone' as const, label: 'Todos', description: 'Cualquier usuario puede escribirte' },
  { id: 'followers' as const, label: 'Seguidores', description: 'Solo quienes te siguen' },
  { id: 'nobody' as const, label: 'Nadie', description: 'Desactiva mensajes directos' },
];

const CONTENT_OPTIONS = [
  { id: 'public' as const, label: 'Público', description: 'Visible para todos' },
  { id: 'followers' as const, label: 'Seguidores', description: 'Solo tu comunidad' },
  { id: 'private' as const, label: 'Privado', description: 'Solo tú' },
];

export function PrivacyDetail({ variant }: { variant: PrivacyVariant }) {
  const { user, updateProfile } = useAuthStore();
  const { privacy, setPrivacy, hydrate } = useSettingsPreferencesStore();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const visibility = user?.profile?.visibility ?? 'PUBLIC';
  const isPrivate = visibility === 'PRIVATE';

  const handleVisibility = useCallback(
    async (nextPrivate: boolean) => {
      try {
        await updateProfile({ visibility: nextPrivate ? 'PRIVATE' : 'PUBLIC' });
      } catch (e) {
        Alert.alert('Error', e instanceof Error ? e.message : 'No se pudo actualizar');
      }
    },
    [updateProfile],
  );

  if (variant === 'account-visibility') {
    return (
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.intro}>
          {isPrivate
            ? 'Tu perfil solo es visible para ti y las personas que autorices.'
            : 'Tu perfil es visible para toda la comunidad creativa.'}
        </Text>
        <SettingsGroup>
          <SettingsRow
            label="Cuenta pública"
            description="Cualquiera puede descubrir tu perfil"
            value={!isPrivate ? 'Activa' : undefined}
            onPress={() => void handleVisibility(false)}
            showChevron={false}
          />
          <SettingsRow
            label="Cuenta privada"
            description="Solo tú decides quién te ve"
            value={isPrivate ? 'Activa' : undefined}
            onPress={() => void handleVisibility(true)}
            showChevron={false}
            isLast
          />
        </SettingsGroup>
      </ScrollView>
    );
  }

  const options =
    variant === 'followers-control'
      ? FOLLOW_OPTIONS
      : variant === 'messages'
        ? MESSAGE_OPTIONS
        : CONTENT_OPTIONS;

  const currentKey =
    variant === 'followers-control'
      ? 'whoCanFollow'
      : variant === 'messages'
        ? 'whoCanMessage'
        : 'contentVisibility';

  const current = privacy[currentKey];

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <SettingsGroup>
        {options.map((opt, index) => (
          <SettingsRow
            key={opt.id}
            label={opt.label}
            description={opt.description}
            value={current === opt.id ? 'Activo' : undefined}
            onPress={() => {
              void hydrate();
              setPrivacy(currentKey, opt.id);
            }}
            showChevron={false}
            isLast={index === options.length - 1}
          />
        ))}
      </SettingsGroup>
      <Text style={styles.note}>
        Preferencia local: se guarda en tu dispositivo. La restricción en el servidor llegará en una
        próxima versión.
      </Text>
    </ScrollView>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    scroll: { paddingBottom: layout.space['2xl'] },
    intro: {
      ...typography.body,
      color: colors.text.secondary,
      paddingHorizontal: layout.space.xl,
      marginBottom: layout.space.md,
    },
    note: {
      ...typography.caption,
      color: colors.text.muted,
      paddingHorizontal: layout.space.xl,
      marginTop: layout.space.sm,
    },
  });
}
