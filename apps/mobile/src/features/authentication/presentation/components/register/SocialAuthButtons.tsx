import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Platform, ActivityIndicator } from 'react-native';
import { AppIcon } from '@design-system/icons';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, fonts, layout, hairlineWidth } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import {
  isOAuthProviderAvailable,
  type OAuthProvider,
} from '@/lib/supabase/socialAuth';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';
import { getSafeErrorMessage } from '@shared/utils/safeError';

const PROVIDERS: { id: OAuthProvider; label: string; icon: 'globe' | 'smartphone' }[] = [
  { id: 'google', label: 'Google', icon: 'globe' },
  { id: 'apple', label: 'Apple', icon: 'smartphone' },
];

type SocialAuthButtonsProps = {
  onSuccess?: () => void;
  onError?: (message: string) => void;
};

export function SocialAuthButtons({ onSuccess, onError }: SocialAuthButtonsProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const loginWithOAuth = useAuthStore((s) => s.loginWithOAuth);
  const [loading, setLoading] = useState<OAuthProvider | null>(null);

  const visibleProviders = PROVIDERS.filter((p) => isOAuthProviderAvailable(p.id));

  const handlePress = async (provider: OAuthProvider) => {
    setLoading(provider);
    try {
      await loginWithOAuth(provider);
      onSuccess?.();
    } catch (e) {
      const msg = getSafeErrorMessage(e, 'No se pudo iniciar sesión');
      if (msg !== 'Inicio de sesión cancelado' && msg !== 'Redirigiendo…') {
        onError?.(msg);
      }
    } finally {
      setLoading(null);
    }
  };

  if (visibleProviders.length === 0) return null;

  return (
    <View style={styles.wrap}>
      <View style={styles.dividerRow}>
        <View style={styles.line} />
        <Text style={styles.dividerText}>o continúa con</Text>
        <View style={styles.line} />
      </View>
      <View style={styles.row}>
        {visibleProviders.map((provider) => {
          const busy = loading === provider.id;
          return (
            <Pressable
              key={provider.id}
              style={[styles.btn, busy && styles.btnBusy]}
              disabled={loading !== null}
              onPress={() => void handlePress(provider.id)}
              accessibilityRole="button"
              accessibilityLabel={`Continuar con ${provider.label}`}
            >
              {busy ? (
                <ActivityIndicator size="small" color={colors.text.primary} />
              ) : (
                <>
                  <AppIcon name={provider.icon} size={18} color={colors.text.primary} />
                  <Text style={styles.btnText}>{provider.label}</Text>
                </>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: { gap: layout.space.sm, marginTop: layout.space.sm },
    dividerRow: { flexDirection: 'row', alignItems: 'center', gap: layout.space.sm },
    line: { flex: 1, height: hairlineWidth, backgroundColor: colors.border.subtle },
    dividerText: { ...typography.caption, color: colors.text.muted },
    row: { flexDirection: 'row', gap: layout.space.sm },
    btn: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: layout.space.xs,
      paddingVertical: layout.space.md,
      borderRadius: layout.radius.md,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      backgroundColor: colors.bg.elevated,
      minHeight: 48,
    },
    btnBusy: { opacity: 0.7 },
    btnText: {
      ...typography.bodyMedium,
      fontFamily: fonts.sansMedium,
      fontSize: 14,
      color: colors.text.primary,
    },
  });
}
