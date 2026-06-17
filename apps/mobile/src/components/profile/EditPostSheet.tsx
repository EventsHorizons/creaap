import React, { useMemo, useState, useEffect } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { AppModal } from '@/components/ui/AppModal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';

interface EditPostSheetProps {
  visible: boolean;
  postId: string | null;
  initialTitle?: string | null;
  initialBody?: string | null;
  onClose: () => void;
  onSave: (data: { postId: string; title: string; body: string }) => void;
  loading?: boolean;
}

export function EditPostSheet({
  visible,
  postId,
  initialTitle,
  initialBody,
  onClose,
  onSave,
  loading,
}: EditPostSheetProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    if (visible) {
      setTitle(initialTitle ?? '');
      setBody(initialBody ?? '');
    }
  }, [visible, initialTitle, initialBody]);

  if (!postId) return null;

  return (
    <AppModal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.wrap}
      >
        <View style={styles.sheet}>
          <Text style={styles.title}>Editar publicación</Text>
          <Input label="Título" value={title} onChangeText={setTitle} placeholder="Opcional" />
          <Input
            label="Descripción"
            value={body}
            onChangeText={setBody}
            placeholder="Cuéntanos sobre tu obra"
            multiline
            style={{ minHeight: 100, textAlignVertical: 'top' }}
          />
          <View style={styles.actions}>
            <Button title="Cancelar" variant="ghost" onPress={onClose} style={styles.btn} />
            <Button
              title="Guardar"
              variant="dark"
              loading={loading}
              onPress={() => onSave({ postId, title: title.trim(), body: body.trim() })}
              style={styles.btn}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </AppModal>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: { flex: 1, justifyContent: 'flex-end', backgroundColor: colors.bg.overlay },
    sheet: {
      padding: spacing.xl,
      paddingBottom: spacing['2xl'],
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      backgroundColor: colors.bg.primary,
      gap: spacing.md,
    },
    title: { ...typography.h3, color: colors.text.primary },
    actions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm },
    btn: { flex: 1 },
  });
}
