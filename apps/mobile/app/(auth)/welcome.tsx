import { useMemo } from 'react';

import { View, Text, StyleSheet } from 'react-native';

import { useRouter } from 'expo-router';

import { Screen } from '@/components/ui/ScreenHeader';

import { Button } from '@/components/ui/Button';

import { PremiumHeroCta } from '@/components/ui/PremiumButton';

import { useTheme } from '@/theme/ThemeContext';

import { spacing, typography, radius, fonts, hairlineWidth } from '@/theme';

import type { ColorPalette } from '@/theme/palettes';

import { WELCOME_VALUE_PROPS, PRODUCT } from '@/components/register/registerConstants';



export default function WelcomeScreen() {

  const router = useRouter();

  const { colors } = useTheme();

  const styles = useMemo(() => createStyles(colors), [colors]);



  return (

    <Screen edges={['top', 'bottom']} style={styles.container}>

      <View style={styles.hero}>

        <View style={styles.logo}>

          <Text style={styles.logoText}>C</Text>

        </View>

        <Text style={styles.eyebrow}>{PRODUCT.audience}</Text>

        <Text style={styles.title}>Creaap</Text>

        <Text style={styles.subtitle}>{PRODUCT.pitch}</Text>

        <Text style={styles.difference}>{PRODUCT.difference}</Text>



        <View style={styles.valueList}>

          {WELCOME_VALUE_PROPS.map((item) => (

            <View key={item.title} style={styles.valueRow}>

              <Text style={styles.valueTitle}>{item.title}</Text>

              <Text style={styles.valueText}>{item.text}</Text>

            </View>

          ))}

        </View>

      </View>



      <View style={styles.actions}>

        <PremiumHeroCta title={PRODUCT.ctaStart} onPress={() => router.push('/(auth)/register')} />

        <Button

          title={PRODUCT.ctaLogin}

          variant="secondary"

          showArrow

          onPress={() => router.push('/(auth)/login')}

        />

        {__DEV__ ? <Text style={styles.hint}>Demo: demo@creaap.app / demo12345</Text> : null}

      </View>

    </Screen>

  );

}



function createStyles(colors: ColorPalette) {

  return StyleSheet.create({

    container: {

      paddingHorizontal: spacing.xl,

      justifyContent: 'space-between',

      paddingBottom: spacing['2xl'],

    },

    hero: {

      flex: 1,

      justifyContent: 'center',

      alignItems: 'center',

      gap: spacing.md,

      paddingHorizontal: spacing.sm,

    },

    logo: {

      width: 72,

      height: 72,

      borderRadius: radius.xl,

      alignItems: 'center',

      justifyContent: 'center',

      marginBottom: spacing.xs,

      backgroundColor: colors.bg.elevated,

      borderWidth: 1,

      borderColor: colors.border.subtle,

    },

    logoText: {

      fontSize: 36,

      fontFamily: fonts.bold,

      color: colors.text.primary,

      letterSpacing: -1,

    },

    eyebrow: {

      ...typography.label,

      color: colors.text.muted,

    },

    title: {

      ...typography.display,

      color: colors.text.primary,

      textAlign: 'center',

    },

    subtitle: {

      ...typography.body,

      color: colors.text.secondary,

      textAlign: 'center',

      maxWidth: 320,

      lineHeight: 24,

    },

    difference: {

      ...typography.caption,

      color: colors.text.muted,

      textAlign: 'center',

      maxWidth: 300,

      lineHeight: 18,

      marginTop: -spacing.xs,

    },

    valueList: {

      width: '100%',

      maxWidth: 320,

      marginTop: spacing.lg,

      gap: spacing.sm,

    },

    valueRow: {

      flexDirection: 'row',

      alignItems: 'baseline',

      gap: spacing.sm,

      paddingVertical: spacing.sm,

      paddingHorizontal: spacing.md,

      borderRadius: radius.lg,

      backgroundColor: colors.bg.elevated,

      borderWidth: hairlineWidth,

      borderColor: colors.border.subtle,

    },

    valueTitle: {

      ...typography.caption,

      fontFamily: fonts.semiBold,

      color: colors.text.primary,

      minWidth: 72,

    },

    valueText: {

      ...typography.caption,

      color: colors.text.secondary,

      flex: 1,

      lineHeight: 18,

    },

    actions: { gap: spacing.sm },

    hint: {

      ...typography.caption,

      color: colors.text.muted,

      textAlign: 'center',

      marginTop: spacing.sm,

    },

  });

}

