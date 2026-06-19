import { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Screen } from '@/components/ui/ScreenHeader';
import { PremiumHeroCta } from '@/components/ui/PremiumButton';
import {
  WelcomeWaveBackground,
  useWelcomeInteractionPulse,
} from '@/components/auth/WelcomeWaveBackground';
import { welcomeMeshContentColors as mesh } from '@/components/auth/welcomeMeshPalette';
import { AppIcon, TabIcons, type AppIconName } from '@/components/ui/Icon';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, layout, fonts, hairlineWidth } from '@/theme';
import { PRODUCT } from '@/components/register/registerConstants';

const PILLARS: { label: string; icon: AppIconName }[] = [
  { label: 'Descubre', icon: TabIcons.discover },
  { label: 'Muestra', icon: 'image' },
  { label: 'Colabora', icon: 'sparkles' },
];

export default function WelcomeScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { pulse, bump, pressIn, pressOut } = useWelcomeInteractionPulse();
  const styles = useMemo(() => createStyles(), []);

  return (
    <Screen edges={['top', 'bottom']} style={styles.screen}>
      <WelcomeWaveBackground pulse={pulse} />

      <View style={styles.body}>
        <Animated.View entering={FadeInDown.duration(480).springify()} style={styles.hero}>
          <View style={styles.logoRing}>
            <LinearGradient
              colors={[...theme.interactiveGradient]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFillObject}
            />
            <View style={styles.logoInner}>
              <Text style={styles.logoText}>C</Text>
            </View>
          </View>

          <Text style={styles.brand}>Creaap</Text>
          <Text style={styles.headline}>Crea. Conecta. Crece.</Text>
          <Text style={styles.subline}>Tu espacio creativo en minutos.</Text>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(100).duration(480).springify()} style={styles.visual}>
          <View style={styles.pillarRow}>
            {PILLARS.map((pillar, index) => (
              <View key={pillar.label} style={styles.pillar}>
                <View style={styles.pillarIconWrap}>
                  <LinearGradient
                    colors={[
                      `${theme.interactiveGradient[index % 3]}33`,
                      `${theme.interactiveGradient[(index + 1) % 3]}18`,
                    ]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={StyleSheet.absoluteFillObject}
                  />
                  <AppIcon name={pillar.icon} size={18} color={mesh.primary} />
                </View>
                <Text style={styles.pillarLabel}>{pillar.label}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(180).duration(480).springify()} style={styles.actions}>
          <PremiumHeroCta
            title="Crear cuenta"
            onPress={() => {
              bump();
              router.push('/(auth)/register');
            }}
            onPressIn={pressIn}
            onPressOut={pressOut}
            showArrow
          />
          <Pressable
            onPress={() => {
              bump();
              router.push('/(auth)/login');
            }}
            onPressIn={pressIn}
            onPressOut={pressOut}
            style={styles.secondaryPress}
            accessibilityRole="link"
            accessibilityLabel={PRODUCT.ctaLogin}
          >
            <Text style={styles.secondaryText}>{PRODUCT.ctaLogin}</Text>
          </Pressable>
          {__DEV__ ? <Text style={styles.hint}>Demo</Text> : null}
        </Animated.View>
      </View>
    </Screen>
  );
}

function createStyles() {
  return StyleSheet.create({
    screen: {
      backgroundColor: 'transparent',
    },
    body: {
      flex: 1,
      paddingHorizontal: spacing.xl,
      paddingBottom: spacing['2xl'],
      justifyContent: 'space-between',
    },
    hero: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingTop: spacing['2xl'],
      gap: spacing.sm,
    },
    logoRing: {
      width: 72,
      height: 72,
      borderRadius: layout.radius.media,
      padding: 2,
      marginBottom: spacing.md,
      overflow: 'hidden',
    },
    logoInner: {
      flex: 1,
      borderRadius: layout.radius.media - 2,
      backgroundColor: mesh.elevated,
      alignItems: 'center',
      justifyContent: 'center',
    },
    logoText: {
      fontSize: 34,
      fontFamily: fonts.sansBold,
      color: mesh.primary,
      letterSpacing: -1,
    },
    brand: {
      ...typography.metadata,
      fontFamily: fonts.sansSemiBold,
      fontSize: 13,
      letterSpacing: 2.4,
      textTransform: 'uppercase',
      color: mesh.muted,
    },
    headline: {
      ...typography.display,
      fontSize: 32,
      lineHeight: 38,
      letterSpacing: -0.9,
      color: mesh.primary,
      textAlign: 'center',
      maxWidth: 300,
    },
    subline: {
      ...typography.body,
      color: mesh.secondary,
      textAlign: 'center',
      maxWidth: 280,
      lineHeight: 22,
      marginTop: spacing.xs,
    },
    visual: {
      alignItems: 'center',
      paddingVertical: spacing.lg,
      marginBottom: spacing.md,
    },
    pillarRow: {
      flexDirection: 'row',
      gap: spacing.md,
      zIndex: 1,
    },
    pillar: {
      alignItems: 'center',
      gap: spacing.sm,
      minWidth: 88,
    },
    pillarIconWrap: {
      width: 52,
      height: 52,
      borderRadius: layout.radius.card,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      borderWidth: hairlineWidth,
      borderColor: mesh.border,
      backgroundColor: mesh.elevated,
    },
    pillarLabel: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: mesh.secondary,
    },
    actions: {
      gap: spacing.md,
      width: '100%',
    },
    secondaryPress: {
      alignSelf: 'center',
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.lg,
    },
    secondaryText: {
      ...typography.bodyMedium,
      fontSize: 15,
      color: mesh.secondary,
    },
    hint: {
      ...typography.caption,
      color: mesh.tertiary,
      textAlign: 'center',
    },
  });
}
