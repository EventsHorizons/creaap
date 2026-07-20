import { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated from 'react-native-reanimated';
import { useEnteringFadeDown, useEnteringFadeUp } from '@design-system/a11y/entering-motion';
import { Screen } from '@design-system/components/ScreenHeader';
import { ButtonHero } from '@design-system/components/Button';
import {
  WelcomeWaveBackground,
  useWelcomeInteractionPulse,
} from '@features/authentication/presentation/components/WelcomeWaveBackground';
import { welcomeMeshContentColors as mesh } from '@design-system/theme/tokens/welcome-mesh';
import { AppIcon, TabIcons, type AppIconName } from '@design-system/icons';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, layout, fonts, hairlineWidth } from '@design-system/theme';
import { PRODUCT } from '@features/authentication/presentation/components/register/registerConstants';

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
  const heroEntering = useEnteringFadeDown();
  const visualEntering = useEnteringFadeUp(100);
  const actionsEntering = useEnteringFadeUp(180);

  return (
    <Screen edges={['top', 'bottom']} style={styles.screen}>
      <WelcomeWaveBackground pulse={pulse} />

      <View style={styles.body}>
        <Animated.View entering={heroEntering} style={styles.hero}>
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

        <Animated.View entering={visualEntering} style={styles.visual}>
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

        <Animated.View entering={actionsEntering} style={styles.actions}>
          <ButtonHero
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
      paddingHorizontal: layout.space.xl,
      paddingBottom: layout.space['2xl'],
      justifyContent: 'space-between',
    },
    hero: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingTop: layout.space['2xl'],
      gap: layout.space.sm,
    },
    logoRing: {
      width: 72,
      height: 72,
      borderRadius: layout.radius.media,
      padding: 2,
      marginBottom: layout.space.md,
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
      marginTop: layout.space.xs,
    },
    visual: {
      alignItems: 'center',
      paddingVertical: layout.space.lg,
      marginBottom: layout.space.md,
    },
    pillarRow: {
      flexDirection: 'row',
      gap: layout.space.md,
      zIndex: 1,
    },
    pillar: {
      alignItems: 'center',
      gap: layout.space.sm,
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
      gap: layout.space.md,
      width: '100%',
    },
    secondaryPress: {
      alignSelf: 'center',
      paddingVertical: layout.space.sm,
      paddingHorizontal: layout.space.lg,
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
