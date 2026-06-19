import React, { useMemo } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, hairlineWidth } from '@/theme';
import { pointerEventsNone } from '@/theme/pointer-events';
import type { ColorPalette } from '@/theme/palettes';
import { IconButton } from '@/components/ui/IconButton';
import { AppIcon, TabIcons } from '@/components/ui/Icon';

interface ProfileHeroProps {
  coverUri?: string | null;
  topInset: number;
  showBack: boolean;
  onBack: () => void;
  isOwnProfile: boolean;
  onSettings: () => void;
  onLibrary?: () => void;
  onEdit?: () => void;
  onTrustMenu?: () => void;
}

export function ProfileHero({
  coverUri,
  topInset,
  showBack,
  onBack,
  isOwnProfile,
  onSettings,
  onLibrary,
  onEdit,
  onTrustMenu,
}: ProfileHeroProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.wrap}>
      {coverUri ? (
        <Image source={{ uri: coverUri }} style={styles.media} resizeMode="cover" />
      ) : (
        <View style={[styles.media, styles.fallback]} />
      )}

      <LinearGradient
        colors={['rgba(0,0,0,0.15)', 'rgba(0,0,0,0.05)', 'rgba(0,0,0,0.55)']}
        locations={[0, 0.45, 1]}
        style={[StyleSheet.absoluteFill, pointerEventsNone]}
      />

      <View style={[styles.topBar, { paddingTop: topInset + spacing.sm }]}>
        {showBack ? (
          <IconButton onPress={onBack} accessibilityLabel="Volver" style={styles.control}>
            <AppIcon name={TabIcons.back} size={18} color="#F6F2EC" />
          </IconButton>
        ) : (
          <View style={styles.controlSpacer} />
        )}

        <View style={styles.topActions}>
          {!isOwnProfile && onTrustMenu ? (
            <IconButton onPress={onTrustMenu} accessibilityLabel="Opciones de seguridad" style={styles.control}>
              <AppIcon name="more-vertical" size={18} color="#F6F2EC" />
            </IconButton>
          ) : null}
          {isOwnProfile && onEdit ? (
            <IconButton onPress={onEdit} accessibilityLabel="Editar perfil" style={styles.control}>
              <AppIcon name="palette" size={18} color="#F6F2EC" />
            </IconButton>
          ) : null}
          {isOwnProfile && onLibrary ? (
            <IconButton onPress={onLibrary} accessibilityLabel="Biblioteca" style={styles.control}>
              <AppIcon name={TabIcons.library} size={18} color="#F6F2EC" />
            </IconButton>
          ) : null}
          {isOwnProfile ? (
            <IconButton onPress={onSettings} accessibilityLabel="Ajustes" style={styles.control}>
              <AppIcon name="settings" size={18} color="#F6F2EC" />
            </IconButton>
          ) : null}
        </View>
      </View>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      height: 248,
      backgroundColor: colors.bg.secondary,
      overflow: 'hidden',
    },
    media: {
      width: '100%',
      height: '100%',
    },
    fallback: {
      backgroundColor: colors.border.subtle,
    },
    topBar: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      zIndex: 2,
    },
    topActions: {
      flexDirection: 'row',
      gap: spacing.sm,
    },
    control: {
      backgroundColor: 'rgba(0,0,0,0.38)',
      borderWidth: hairlineWidth,
      borderColor: 'rgba(255,255,255,0.16)',
    },
    controlSpacer: {
      width: 36,
    },
  });
}
