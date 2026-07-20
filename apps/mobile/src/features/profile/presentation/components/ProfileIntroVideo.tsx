import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { AppIcon } from '@design-system/icons';
import { mediaOverlay } from '@design-system/patterns/overlay-tokens';

interface ProfileIntroVideoProps {
  uri: string;
  title?: string;
}

export function ProfileIntroVideo({ uri, title = 'Video de presentación' }: ProfileIntroVideoProps) {
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const ref = useRef<Video>(null);
  const [playing, setPlaying] = React.useState(false);

  useEffect(() => {
    return () => {
      ref.current?.pauseAsync().catch(() => undefined);
    };
  }, []);

  const toggle = () => {
    if (playing) {
      ref.current?.pauseAsync().catch(() => undefined);
      setPlaying(false);
    } else {
      ref.current?.playAsync().catch(() => undefined);
      setPlaying(true);
    }
  };

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Presentación</Text>
      <Pressable onPress={toggle} style={styles.player}>
        <Video
          ref={ref}
          source={{ uri }}
          style={styles.video}
          resizeMode={ResizeMode.COVER}
          isLooping
          isMuted={false}
        />
        {!playing ? (
          <View style={styles.overlay}>
            <View style={styles.playBtn}>
              <AppIcon name="play" size={22} color={colors.text.inverse} />
            </View>
          </View>
        ) : null}
      </Pressable>
      <Text style={styles.caption}>{title}</Text>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: { gap: layout.space.sm },
    label: {
      ...typography.label,
      color: colors.text.muted,
    },
    player: {
      borderRadius: layout.radius.md,
      overflow: 'hidden',
      aspectRatio: 16 / 9,
      backgroundColor: colors.border.subtle,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    video: {
      width: '100%',
      height: '100%',
    },
    overlay: {
      ...StyleSheet.absoluteFillObject,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: mediaOverlay.mediaScrimSoft,
    },
    playBtn: {
      width: 52,
      height: 52,
      borderRadius: 26,
      backgroundColor: mediaOverlay.mediaScrimStrong,
      alignItems: 'center',
      justifyContent: 'center',
    },
    caption: {
      ...typography.caption,
      color: colors.text.secondary,
    },
  });
}
