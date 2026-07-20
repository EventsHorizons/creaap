import { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { AppIcon } from '@design-system/icons';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, fonts, layout, hairlineWidth } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import type { PickerMediaKind } from '@features/create/infrastructure/hooks/useMediaPicker';

type MediaPickerZoneProps = {
  kind: PickerMediaKind;
  hasMedia: boolean;
  loading?: boolean;
  onGallery: () => void;
  onCamera?: () => void;
  showCamera?: boolean;
};

export function MediaPickerZone({
  kind,
  hasMedia,
  loading,
  onGallery,
  onCamera,
  showCamera,
}: MediaPickerZoneProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const label =
    kind === 'VIDEO' ? 'video' : kind === 'AUDIO' ? 'audio' : 'foto';

  if (hasMedia) return null;

  return (
    <View style={styles.wrap}>
      <Pressable
        style={styles.mainZone}
        onPress={onGallery}
        disabled={loading}
        accessibilityRole="button"
        accessibilityLabel={`Seleccionar ${label}`}
      >
        {loading ? (
          <ActivityIndicator color={colors.text.primary} />
        ) : (
          <>
            <View style={styles.iconCircle}>
              <AppIcon name="plus" size={28} color={colors.text.primary} />
            </View>
            <Text style={styles.mainText}>Toca para elegir {label}</Text>
            <Text style={styles.subText}>Galería{kind === 'AUDIO' ? ' o archivos' : ''}</Text>
          </>
        )}
      </Pressable>

      {showCamera && onCamera && kind !== 'AUDIO' ? (
        <Pressable style={styles.cameraBtn} onPress={onCamera} disabled={loading}>
          <AppIcon name="image" size={18} color={colors.text.primary} />
          <Text style={styles.cameraText}>Cámara</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: { gap: layout.space.sm },
    mainZone: {
      minHeight: 200,
      borderRadius: layout.radius.media,
      borderWidth: hairlineWidth * 2,
      borderStyle: 'dashed',
      borderColor: colors.border.subtle,
      backgroundColor: colors.bg.elevated,
      alignItems: 'center',
      justifyContent: 'center',
      gap: layout.space.sm,
      padding: layout.space.xl,
    },
    iconCircle: {
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: colors.bg.secondary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    mainText: {
      ...typography.bodyMedium,
      fontFamily: fonts.sansSemiBold,
      color: colors.text.primary,
    },
    subText: { ...typography.caption, color: colors.text.muted },
    cameraBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: layout.space.xs,
      paddingVertical: layout.space.md,
      borderRadius: layout.radius.md,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      backgroundColor: colors.bg.elevated,
    },
    cameraText: { ...typography.bodyMedium, fontSize: 14, color: colors.text.primary },
  });
}
