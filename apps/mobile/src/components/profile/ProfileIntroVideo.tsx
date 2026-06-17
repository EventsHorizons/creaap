import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, hairlineWidth } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { AppIcon } from '@/components/ui/Icon';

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
    wrap: { gap: spacing.sm },
    label: {
      ...typography.label,
      color: colors.text.muted,
    },
    player: {
      borderRadius: radius.xl,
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
      backgroundColor: 'rgba(0,0,0,0.2)',
    },
    playBtn: {
      width: 52,
      height: 52,
      borderRadius: 26,
      backgroundColor: 'rgba(0,0,0,0.55)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    caption: {
      ...typography.caption,
      color: colors.text.secondary,
    },
  });
}
