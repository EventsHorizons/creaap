import { useCallback, useEffect, useMemo } from 'react';
import { Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  Easing,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import {
  welcomeMeshContentColors,
  welcomeMeshMotion,
  welcomeMeshOrbAlpha,
  welcomeMeshPalette,
} from '@design-system/theme/tokens/welcome-mesh';
import { pointerEventsNone } from '@design-system/theme/pointer-events';
import { useExperience } from '@shared/hooks/useExperience';

export type WelcomeWaveBackgroundProps = {
  pulse?: SharedValue<number>;
};

export function useWelcomeInteractionPulse() {
  const { reduceMotion } = useExperience();
  const pulse = useSharedValue(0);

  const bump = useCallback(() => {
    if (reduceMotion) return;
    pulse.value = withSequence(
      withTiming(1, { duration: 420, easing: Easing.out(Easing.cubic) }),
      withTiming(0, { duration: 1500, easing: Easing.inOut(Easing.quad) }),
    );
  }, [pulse, reduceMotion]);

  const pressIn = useCallback(() => {
    if (reduceMotion) return;
    pulse.value = withTiming(0.55, { duration: 240, easing: Easing.out(Easing.cubic) });
  }, [pulse, reduceMotion]);

  const pressOut = useCallback(() => {
    if (reduceMotion) return;
    pulse.value = withTiming(0, { duration: 560, easing: Easing.inOut(Easing.quad) });
  }, [pulse, reduceMotion]);

  return { pulse, bump, pressIn, pressOut };
}

const AnimatedView = Animated.View;
const { base, wine, wineGlow, purple, purpleGlow, violet } = welcomeMeshPalette;

type MeshOrbProps = {
  colors: readonly [string, string];
  size: number;
  drift: SharedValue<number>;
  tx: [number, number];
  ty: [number, number];
  scaleRange: [number, number];
  top: number;
  left: number;
  pulse: SharedValue<number>;
};

function MeshOrb({ colors, size, drift, tx, ty, scaleRange, top, left, pulse }: MeshOrbProps) {
  const motion = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(drift.value, [0, 1], tx) },
      { translateY: interpolate(drift.value, [0, 1], ty) },
      { scale: interpolate(drift.value, [0, 1], scaleRange) * (1 + pulse.value * 0.04) },
    ],
  }));

  return (
    <AnimatedView
      style={[styles.orb, { width: size, height: size, top, left, borderRadius: size }, motion]}
    >
      <LinearGradient
        colors={[
          `${colors[0]}${welcomeMeshOrbAlpha.inner}`,
          `${colors[1]}${welcomeMeshOrbAlpha.mid}`,
          'transparent',
        ]}
        locations={[0, 0.45, 1]}
        start={{ x: 0.2, y: 0.15 }}
        end={{ x: 0.85, y: 0.9 }}
        style={StyleSheet.absoluteFillObject}
      />
    </AnimatedView>
  );
}

/** Full-screen fluid gradient mesh — Reanimated + expo-blur + LinearGradient. */
export function WelcomeWaveBackground({ pulse: externalPulse }: WelcomeWaveBackgroundProps) {
  const { width, height } = useWindowDimensions();
  const { reduceMotion } = useExperience();
  const internalPulse = useSharedValue(0);
  const pulse = externalPulse ?? internalPulse;

  const driftA = useSharedValue(0);
  const driftB = useSharedValue(0);
  const driftC = useSharedValue(0);
  const driftD = useSharedValue(0);

  useEffect(() => {
    if (reduceMotion) {
      driftA.value = 0;
      driftB.value = 0;
      driftC.value = 0;
      driftD.value = 0;
      return;
    }
    const ease = Easing.inOut(Easing.sin);
    driftA.value = withRepeat(
      withTiming(1, { duration: welcomeMeshMotion.driftA, easing: ease }),
      -1,
      true,
    );
    driftB.value = withRepeat(
      withTiming(1, { duration: welcomeMeshMotion.driftB, easing: ease }),
      -1,
      true,
    );
    driftC.value = withRepeat(
      withTiming(1, { duration: welcomeMeshMotion.driftC, easing: ease }),
      -1,
      true,
    );
    driftD.value = withRepeat(
      withTiming(1, { duration: welcomeMeshMotion.driftD, easing: ease }),
      -1,
      true,
    );
  }, [driftA, driftB, driftC, driftD, reduceMotion]);

  const orbSize = useMemo(() => Math.max(width, height) * 0.95, [width, height]);

  return (
    <View style={[styles.root, { backgroundColor: base }, pointerEventsNone]}>
      <View style={styles.canvas}>
        <MeshOrb
          colors={[purpleGlow, purple]}
          size={orbSize * 1.05}
          drift={driftA}
          tx={[-width * 0.12, width * 0.14]}
          ty={[-height * 0.08, height * 0.12]}
          scaleRange={[1, 1.12]}
          top={-height * 0.18}
          left={-width * 0.28}
          pulse={pulse}
        />
        <MeshOrb
          colors={[wineGlow, wine]}
          size={orbSize * 0.88}
          drift={driftB}
          tx={[width * 0.1, -width * 0.16]}
          ty={[height * 0.06, -height * 0.1]}
          scaleRange={[1.04, 0.92]}
          top={height * 0.22}
          left={width * 0.42}
          pulse={pulse}
        />
        <MeshOrb
          colors={[violet, wine]}
          size={orbSize * 1.15}
          drift={driftC}
          tx={[-width * 0.08, width * 0.1]}
          ty={[height * 0.05, -height * 0.06]}
          scaleRange={[1.02, 1.08]}
          top={height * 0.48}
          left={-width * 0.2}
          pulse={pulse}
        />
        <MeshOrb
          colors={[purpleGlow, purple]}
          size={orbSize * 0.62}
          drift={driftD}
          tx={[0, width * 0.18]}
          ty={[0, height * 0.12]}
          scaleRange={[1, 1.1]}
          top={height * 0.08}
          left={width * 0.12}
          pulse={pulse}
        />
        <MeshOrb
          colors={[wineGlow, wine]}
          size={orbSize * 0.52}
          drift={driftB}
          tx={[-width * 0.14, 0]}
          ty={[-height * 0.08, 0]}
          scaleRange={[1, 1.06]}
          top={height * 0.62}
          left={width * 0.52}
          pulse={pulse}
        />
      </View>

      {Platform.OS === 'web' ? (
        <BlurView
          intensity={welcomeMeshPalette.blurIntensity}
          tint="dark"
          style={StyleSheet.absoluteFillObject}
        />
      ) : (
        <View
          style={[StyleSheet.absoluteFillObject, { backgroundColor: welcomeMeshPalette.veil }]}
        />
      )}

      <LinearGradient
        colors={[
          welcomeMeshPalette.scrimStrong,
          welcomeMeshPalette.scrimMid,
          welcomeMeshPalette.scrimSoft,
          'transparent',
        ]}
        locations={[0, 0.38, 0.62, 0.88]}
        start={{ x: 0.5, y: 0.38 }}
        end={{ x: 0.5, y: 0.85 }}
        style={StyleSheet.absoluteFillObject}
      />

      <LinearGradient
        colors={[welcomeMeshPalette.scrimTop, 'transparent']}
        locations={[0, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={styles.topScrim}
      />

      <LinearGradient
        colors={[base, welcomeMeshPalette.scrimBottom, 'transparent']}
        locations={[0, 0.38, 1]}
        start={{ x: 0.5, y: 1 }}
        end={{ x: 0.5, y: 0 }}
        style={styles.bottomScrim}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  canvas: {
    ...StyleSheet.absoluteFillObject,
  },
  orb: {
    position: 'absolute',
    overflow: 'hidden',
  },
  topScrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '18%',
  },
  bottomScrim: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '46%',
  },
});
