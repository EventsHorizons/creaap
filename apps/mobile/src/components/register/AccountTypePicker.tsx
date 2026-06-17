import { useMemo } from 'react';

import { Pressable, Text, StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme/ThemeContext';

import { spacing, typography, radius, fonts, hairlineWidth } from '@/theme';

import type { ColorPalette } from '@/theme/palettes';

import { ACCOUNT_TYPES, type AccountTypeId } from './registerConstants';



interface AccountTypePickerProps {

  value: AccountTypeId | null;

  onChange: (id: AccountTypeId) => void;

}



export function AccountTypePicker({ value, onChange }: AccountTypePickerProps) {

  const { colors } = useTheme();

  const styles = useMemo(() => createStyles(colors), [colors]);



  return (

    <View style={styles.list}>

      {ACCOUNT_TYPES.map((type) => {

        const selected = value === type.id;

        return (

          <Pressable

            key={type.id}

            onPress={() => onChange(type.id)}

            style={[styles.card, selected && styles.cardSelected]}

            accessibilityRole="radio"

            accessibilityState={{ selected }}

          >

            <View style={styles.cardHeader}>

              <Text style={[styles.title, selected && styles.titleSelected]}>{type.title}</Text>

              <View style={[styles.radio, selected && styles.radioSelected]}>

                {selected ? <View style={styles.radioDot} /> : null}

              </View>

            </View>

            <Text style={styles.description}>{type.description}</Text>

            {selected ? (

              <Text style={styles.preview}>{type.preview}</Text>

            ) : null}

          </Pressable>

        );

      })}

    </View>

  );

}



function createStyles(colors: ColorPalette) {

  return StyleSheet.create({

    list: { gap: spacing.sm },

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

    cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },

    title: { ...typography.body, fontFamily: fonts.medium, color: colors.text.secondary },

    titleSelected: { color: colors.text.primary },

    description: { ...typography.caption, color: colors.text.muted, lineHeight: 18 },

    preview: {

      ...typography.caption,

      fontFamily: fonts.medium,

      color: colors.text.secondary,

      lineHeight: 17,

      marginTop: spacing.xs,

      paddingTop: spacing.sm,

      borderTopWidth: hairlineWidth,

      borderTopColor: colors.border.subtle,

    },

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

  });

}

