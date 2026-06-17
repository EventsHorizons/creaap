import { useMemo, useState } from 'react';
import { ScrollView, Text, StyleSheet, View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { SettingsGroup, SettingsEmptyState } from '@/components/settings/SettingsList';
import { useAuthStore } from '@/stores/authStore';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, fonts } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { useVerificationStatus, useRequestVerification } from '@/hooks/useTrust';

interface InfoRowProps {
  label: string;
  value: string;
  hint?: string;
}

function InfoRow({ label, value, hint }: InfoRowProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createInfoStyles(colors), [colors]);

  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
}

export function AccountInfoDetail({ variant }: { variant: 'username' | 'email' | 'phone' | 'password' | 'verification' | 'connected-accounts' }) {
  const { user } = useAuthStore();
  const profile = user?.profile;
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  if (variant === 'username') {
    return (
      <ScrollView contentContainerStyle={styles.scroll}>
        <SettingsGroup>
          <InfoRow label="Usuario" value={`@${profile?.username ?? '—'}`} hint="Tu nombre de usuario es único en Creaap." />
        </SettingsGroup>
        <Text style={styles.note}>Para cambiar tu @ contacta a soporte@creaap.app</Text>
      </ScrollView>
    );
  }

  if (variant === 'email') {
    return (
      <ScrollView contentContainerStyle={styles.scroll}>
        <SettingsGroup>
          <InfoRow label="Correo" value={user?.email ?? '—'} hint="Usado para iniciar sesión y recuperar acceso." />
        </SettingsGroup>
        <Text style={styles.note}>El cambio de email estará disponible pronto.</Text>
      </ScrollView>
    );
  }

  if (variant === 'phone') {
    return (
      <ScrollView contentContainerStyle={styles.scroll}>
        <SettingsEmptyState
          title="Sin teléfono vinculado"
          description="Añade tu número para verificación y recuperación de cuenta. Disponible próximamente."
        />
      </ScrollView>
    );
  }

  if (variant === 'password') {
    return (
      <ScrollView contentContainerStyle={styles.scroll}>
        <SettingsGroup>
          <InfoRow label="Contraseña" value="••••••••" hint="Última actualización desconocida." />
        </SettingsGroup>
        <Text style={styles.note}>El cambio de contraseña desde la app estará disponible pronto. Usa recuperación por email si la olvidaste.</Text>
      </ScrollView>
    );
  }

  if (variant === 'verification') {
    return <VerificationDetail />;
  }

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <SettingsEmptyState
        title="Sin cuentas conectadas"
        description="Pronto podrás vincular Google, Apple y otras plataformas para acceder más rápido."
      />
    </ScrollView>
  );
}

function VerificationDetail() {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { data } = useVerificationStatus();
  const request = useRequestVerification();
  const [message, setMessage] = useState('');
  const verified = data?.isVerified ?? false;
  const pending = data?.requestStatus === 'PENDING';

  return (
    <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
      <SettingsGroup>
        <InfoRow
          label="Estado"
          value={verified ? 'Verificado ✓' : pending ? 'En revisión' : 'Sin verificar'}
          hint={
            verified
              ? 'Tu cuenta tiene la insignia de verificación.'
              : pending
                ? 'Estamos revisando tu solicitud.'
                : 'La verificación destaca creadores con trayectoria consolidada.'
          }
        />
      </SettingsGroup>
      {!verified && !pending ? (
        <View style={styles.form}>
          <Input
            label="Mensaje opcional"
            placeholder="Enlace a portfolio, premios, prensa…"
            multiline
            value={message}
            onChangeText={setMessage}
          />
          <Button
            title="Solicitar verificación"
            variant="dark"
            loading={request.isPending}
            onPress={() => request.mutate(message.trim() || undefined)}
          />
        </View>
      ) : null}
    </ScrollView>
  );
}

function createInfoStyles(colors: ColorPalette) {
  return StyleSheet.create({
    row: { padding: spacing.lg, gap: spacing.xs },
    label: { ...typography.label, color: colors.text.muted },
    value: { ...typography.body, fontFamily: fonts.medium, color: colors.text.primary },
    hint: { ...typography.caption, color: colors.text.secondary },
  });
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    scroll: { paddingBottom: spacing['2xl'] },
    form: { padding: spacing.lg, gap: spacing.md },
    note: {
      ...typography.caption,
      color: colors.text.muted,
      paddingHorizontal: spacing.xl,
      lineHeight: 18,
    },
  });
}
