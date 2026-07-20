import { useMemo, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { AppIcon } from '@design-system/icons';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, fonts, layout, hairlineWidth } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import type { PickerMediaKind } from '@features/create/infrastructure/hooks/useMediaPicker';

type ContentPreviewProps = {
  uri: string;
  kind: PickerMediaKind;
  title?: string;
  body?: string;
  onReplace?: () => void;
};

export function ContentPreview({ uri, kind, title, body, onReplace }: ContentPreviewProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const videoRef = useRef<Video>(null);

  useEffect(() => {
    return () => {
      void videoRef.current?.stopAsync();
    };
  }, []);

  return (
    <View style={styles.wrap}>
      <View style={styles.mediaFrame}>
        {kind === 'IMAGE' ? (
          <Image source={{ uri }} style={styles.media} resizeMode="cover" />
        ) : kind === 'VIDEO' ? (
          <Video
            ref={videoRef}
            source={{ uri }}
            style={styles.media}
            resizeMode={ResizeMode.COVER}
            useNativeControls
            isLooping
          />
        ) : (
          <View style={styles.audioPlate}>
            <AppIcon name="play" size={32} color={colors.text.primary} />
            <Text style={styles.audioLabel}>Audio listo para publicar</Text>
          </View>
        )}
        {onReplace ? (
          <Pressable style={styles.replaceBtn} onPress={onReplace}>
            <Text style={styles.replaceText}>Cambiar</Text>
          </Pressable>
        ) : null}
      </View>

      {(title || body) ? (
        <View style={styles.meta}>
          {title ? <Text style={styles.previewTitle}>{title}</Text> : null}
          {body ? (
            <Text style={styles.previewBody} numberOfLines={3}>
              {body}
            </Text>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: { gap: layout.space.md },
    mediaFrame: {
      borderRadius: layout.radius.media,
      overflow: 'hidden',
      backgroundColor: colors.bg.secondary,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    media: { width: '100%', aspectRatio: 4 / 5, backgroundColor: colors.bg.secondary },
    audioPlate: {
      aspectRatio: 16 / 9,
      alignItems: 'center',
      justifyContent: 'center',
      gap: layout.space.sm,
      backgroundColor: colors.bg.elevated,
    },
    audioLabel: { ...typography.bodyMedium, color: colors.text.secondary },
    replaceBtn: {
      position: 'absolute',
      top: layout.space.sm,
      right: layout.space.sm,
      paddingHorizontal: layout.space.md,
      paddingVertical: 6,
      borderRadius: layout.radius.pill,
      backgroundColor: `${colors.bg.primary}DD`,
    },
    replaceText: { ...typography.caption, fontFamily: fonts.sansMedium, color: colors.text.primary },
    meta: { gap: 4 },
    previewTitle: { ...typography.title, color: colors.text.primary },
    previewBody: { ...typography.body, color: colors.text.secondary, lineHeight: 20 },
  });
}
