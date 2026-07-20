import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { layout } from '@design-system/theme';
import { IconButton } from '@design-system/components/IconButton';
import { AppIcon, TabIcons } from '@design-system/icons';
import {
  ProfileHeroFrame,
  profileHeroControlStyle,
  profileHeroIconColor,
} from '@design-system/patterns/profile-hero-frame';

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
  const controlStyle = useMemo(() => profileHeroControlStyle(), []);

  const toolbar = (
    <>
      {showBack ? (
        <IconButton onPress={onBack} accessibilityLabel="Volver" style={controlStyle}>
          <AppIcon name={TabIcons.back} size={18} color={profileHeroIconColor} />
        </IconButton>
      ) : (
        <View style={styles.controlSpacer} />
      )}

      <View style={styles.topActions}>
        {!isOwnProfile && onTrustMenu ? (
          <IconButton onPress={onTrustMenu} accessibilityLabel="Opciones de seguridad" style={controlStyle}>
            <AppIcon name="more-vertical" size={18} color={profileHeroIconColor} />
          </IconButton>
        ) : null}
        {isOwnProfile && onEdit ? (
          <IconButton onPress={onEdit} accessibilityLabel="Editar perfil" style={controlStyle}>
            <AppIcon name="palette" size={18} color={profileHeroIconColor} />
          </IconButton>
        ) : null}
        {isOwnProfile && onLibrary ? (
          <IconButton onPress={onLibrary} accessibilityLabel="Biblioteca" style={controlStyle}>
            <AppIcon name={TabIcons.library} size={18} color={profileHeroIconColor} />
          </IconButton>
        ) : null}
        {isOwnProfile ? (
          <IconButton onPress={onSettings} accessibilityLabel="Ajustes" style={controlStyle}>
            <AppIcon name="settings" size={18} color={profileHeroIconColor} />
          </IconButton>
        ) : null}
      </View>
    </>
  );

  return <ProfileHeroFrame coverUri={coverUri} topInset={topInset} toolbar={toolbar} />;
}

const styles = StyleSheet.create({
  topActions: {
    flexDirection: 'row',
    gap: layout.space.sm,
  },
  controlSpacer: {
    width: 36,
  },
});
