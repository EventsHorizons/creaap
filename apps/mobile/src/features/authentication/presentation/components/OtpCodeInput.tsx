import React, { useRef, useMemo } from 'react';
import { View, TextInput, StyleSheet, Pressable, Text, Platform } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, fonts, layout, hairlineWidth } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';

const LENGTH = 6;

type OtpCodeInputProps = {
  value: string;
  onChange: (code: string) => void;
  onComplete?: (code: string) => void;
  disabled?: boolean;
};

export function OtpCodeInput({ value, onChange, onComplete, disabled }: OtpCodeInputProps) {
  const inputRef = useRef<TextInput>(null);
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const digits = value.padEnd(LENGTH, ' ').slice(0, LENGTH).split('');

  const handleChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, LENGTH);
    onChange(cleaned);
    if (cleaned.length === LENGTH) {
      onComplete?.(cleaned);
    }
  };

  return (
    <Pressable style={styles.wrap} onPress={() => inputRef.current?.focus()} disabled={disabled}>
      <View style={styles.row}>
        {digits.map((d, i) => (
          <View
            key={i}
            style={[
              styles.cell,
              d.trim() ? styles.cellFilled : null,
              i === value.length ? styles.cellActive : null,
            ]}
          >
            <Text style={styles.digit}>{d.trim() ? d : ''}</Text>
          </View>
        ))}
      </View>
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={handleChange}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete={Platform.OS === 'android' ? 'sms-otp' : 'one-time-code'}
        maxLength={LENGTH}
        style={styles.hiddenInput}
        editable={!disabled}
        caretHidden
      />
    </Pressable>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: { width: '100%' },
    row: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: layout.space.sm,
    },
    cell: {
      width: 44,
      height: 52,
      borderRadius: layout.radius.md,
      borderWidth: hairlineWidth * 2,
      borderColor: colors.border.subtle,
      backgroundColor: colors.bg.elevated,
      alignItems: 'center',
      justifyContent: 'center',
    },
    cellFilled: {
      borderColor: colors.text.primary,
    },
    cellActive: {
      borderColor: colors.text.primary,
      backgroundColor: colors.bg.secondary,
    },
    digit: {
      ...typography.title,
      fontSize: 22,
      color: colors.text.primary,
      fontFamily: fonts.mono,
    },
    hiddenInput: {
      position: 'absolute',
      opacity: 0,
      width: 1,
      height: 1,
    },
  });
}
