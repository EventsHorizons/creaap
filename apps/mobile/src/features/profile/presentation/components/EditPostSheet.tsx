import React, { useMemo, useState, useEffect } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { AppModal } from '@design-system/components/AppModal';
import { Input } from '@design-system/components/Input';
import { Button } from '@design-system/components/Button';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';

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
              variant="primary"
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
      padding: layout.space.xl,
      paddingBottom: layout.space['2xl'],
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      backgroundColor: colors.bg.primary,
      gap: layout.space.md,
    },
    title: { ...typography.h3, color: colors.text.primary },
    actions: { flexDirection: 'row', gap: layout.space.sm, marginTop: layout.space.sm },
    btn: { flex: 1 },
  });
}
