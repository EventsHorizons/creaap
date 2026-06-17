import { useMemo } from 'react';
import { ScrollView, Text, StyleSheet, Pressable, View } from 'react-native';
import { SettingsGroup } from '@/components/settings/SettingsList';
import { useExperience } from '@/hooks/useExperience';
import { MOTION_SPEED_PRESETS, type AnimationSpeed } from '@/theme/motion-system';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, fonts } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';

export function ExperienceSpeedDetail() {
  const { animationSpeed, setAnimationSpeed, systemReducedMotion, reduceMotion } = useExperience();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <Text style={styles.intro}>
        Controla qué tan ágil se siente Creaap: animaciones, gestos y transiciones.
      </Text>

      {systemReducedMotion ? (
        <Text style={styles.systemNote}>
          Tu dispositivo tiene activado “Reducir movimiento”. La app usará el modo Suave automáticamente.
        </Text>
      ) : null}

      <SettingsGroup>
        <View style={styles.list}>
          {MOTION_SPEED_PRESETS.map((preset) => {
            const selected = animationSpeed === preset.id;
            return (
              <Pressable
                key={preset.id}
                onPress={() => setAnimationSpeed(preset.id as AnimationSpeed)}
                style={[styles.card, selected && styles.cardSelected]}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
              >
                <View style={styles.cardHeader}>
                  <Text style={[styles.title, selected && styles.titleSelected]}>{preset.label}</Text>
                  <View style={[styles.radio, selected && styles.radioSelected]}>
                    {selected ? <View style={styles.radioDot} /> : null}
                  </View>
                </View>
                <Text style={styles.description}>{preset.description}</Text>
                <Text style={styles.meta}>
                  {preset.id === 'fast'
                    ? 'Ideal para explorar rápido'
                    : preset.id === 'balanced'
                      ? 'Recomendada'
                      : 'Mínimo movimiento'}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </SettingsGroup>

      {reduceMotion ? (
        <Text style={styles.footerNote}>
          Con el modo Suave, las animaciones de entrada se omiten y los gestos son más discretos.
        </Text>
      ) : null}
    </ScrollView>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    scroll: { paddingBottom: spacing['2xl'] },
    intro: {
      ...typography.body,
      color: colors.text.secondary,
      paddingHorizontal: spacing.xl,
      marginBottom: spacing.md,
      lineHeight: 22,
    },
    systemNote: {
      ...typography.caption,
      color: colors.text.muted,
      paddingHorizontal: spacing.xl,
      marginBottom: spacing.md,
    },
    list: { gap: spacing.sm, padding: spacing.lg },
    card: {
      padding: spacing.lg,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      backgroundColor: colors.bg.elevated,
      gap: spacing.xs,
    },
    cardSelected: {
      borderColor: colors.border.strong,
      backgroundColor: colors.bg.secondary,
    },
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    title: {
      ...typography.body,
      fontFamily: fonts.medium,
      color: colors.text.secondary,
    },
    titleSelected: { color: colors.text.primary },
    description: { ...typography.caption, color: colors.text.secondary, lineHeight: 18 },
    meta: { ...typography.caption, color: colors.text.muted },
    radio: {
      width: 20,
      height: 20,
      borderRadius: radius.full,
      borderWidth: 1.5,
      borderColor: colors.border.default,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioSelected: { borderColor: colors.text.primary },
    radioDot: {
      width: 10,
      height: 10,
      borderRadius: radius.full,
      backgroundColor: colors.text.primary,
    },
    footerNote: {
      ...typography.caption,
      color: colors.text.muted,
      paddingHorizontal: spacing.xl,
      marginTop: spacing.sm,
    },
  });
}
