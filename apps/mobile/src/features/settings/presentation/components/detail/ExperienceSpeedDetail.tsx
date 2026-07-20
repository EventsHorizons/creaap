import { useMemo } from 'react';
import { ScrollView, Text, StyleSheet, Pressable, View } from 'react-native';
import { SettingsGroup } from '@features/settings/presentation/components/SettingsList';
import { useExperience } from '@shared/hooks/useExperience';
import { MOTION_SPEED_PRESETS, type AnimationSpeed } from '@design-system/theme/motion-system';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, fonts, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';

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
    scroll: { paddingBottom: layout.space['2xl'] },
    intro: {
      ...typography.body,
      color: colors.text.secondary,
      paddingHorizontal: layout.space.xl,
      marginBottom: layout.space.md,
      lineHeight: 22,
    },
    systemNote: {
      ...typography.caption,
      color: colors.text.muted,
      paddingHorizontal: layout.space.xl,
      marginBottom: layout.space.md,
    },
    list: { gap: layout.space.sm, padding: layout.space.lg },
    card: {
      padding: layout.space.lg,
      borderRadius: layout.radius.md,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      backgroundColor: colors.bg.elevated,
      gap: layout.space.xs,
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
      fontFamily: fonts.sansMedium,
      color: colors.text.secondary,
    },
    titleSelected: { color: colors.text.primary },
    description: { ...typography.caption, color: colors.text.secondary, lineHeight: 18 },
    meta: { ...typography.caption, color: colors.text.muted },
    radio: {
      width: 20,
      height: 20,
      borderRadius: layout.radius.pill,
      borderWidth: 1.5,
      borderColor: colors.border.default,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioSelected: { borderColor: colors.text.primary },
    radioDot: {
      width: 10,
      height: 10,
      borderRadius: layout.radius.pill,
      backgroundColor: colors.text.primary,
    },
    footerNote: {
      ...typography.caption,
      color: colors.text.muted,
      paddingHorizontal: layout.space.xl,
      marginTop: layout.space.sm,
    },
  });
}
