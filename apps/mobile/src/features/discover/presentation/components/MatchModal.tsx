import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { AppModal } from '@design-system/components/AppModal';
import { LinearGradient } from 'expo-linear-gradient';
import type { ProfileSummary } from '@creaap/types';
import { Button } from '@design-system/components/Button';
import { AppIcon, TabIcons } from '@design-system/icons';
import { typography, layout } from '@design-system/theme';
import { useTheme } from '@design-system/theme/ThemeContext';
import type { ColorPalette } from '@design-system/theme/palettes';
import { NAV } from '@/content/navigationCopy';

interface MatchModalProps {
  visible: boolean;
  matchedUser: ProfileSummary | null;
  onClose: () => void;
  onMessage: () => void;
  onCollaborate: () => void;
}

export function MatchModal({
  visible,
  matchedUser,
  onClose,
  onMessage,
  onCollaborate,
}: MatchModalProps) {
  const { colors, theme } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  if (!matchedUser) return null;

  return (
    <AppModal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <LinearGradient
            colors={[...theme.interactiveGradient]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.iconRingGradient}
          >
            <View style={styles.iconRing}>
              <AppIcon name={TabIcons.sparkles} size={24} color={colors.text.primary} />
            </View>
          </LinearGradient>

          <Text style={styles.title}>¡Match!</Text>
          <Text style={styles.subtitle}>
            Tú y {matchedUser.displayName} comparten interés. Escribid y proponed un proyecto.
          </Text>

          {matchedUser.avatarUrl ? (
            <Image source={{ uri: matchedUser.avatarUrl }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarPlaceholder]} />
          )}

          <Text style={styles.name}>{matchedUser.displayName}</Text>
          <Text style={styles.discipline}>{matchedUser.disciplines[0] ?? 'Creativo'}</Text>

          <View style={styles.actions}>
            <Button title="Enviar mensaje" onPress={onMessage} variant="primary" />
            <Button title="Proponer colaboración" onPress={onCollaborate} variant="secondary" showArrow />
            <Pressable onPress={onClose} style={styles.skip}>
              <Text style={styles.skipText}>{NAV.keepExploring}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </AppModal>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    backdrop: {
      flex: 1,
      backgroundColor: colors.bg.overlay,
      alignItems: 'center',
      justifyContent: 'center',
      padding: layout.space.xl,
    },
    card: {
      backgroundColor: colors.bg.elevated,
      borderRadius: layout.radius.md,
      padding: layout.space['2xl'],
      alignItems: 'center',
      width: '100%',
      maxWidth: 360,
      borderWidth: 1,
      borderColor: colors.border.subtle,
    },
    iconRingGradient: {
      width: 68,
      height: 68,
      borderRadius: 34,
      padding: 1,
      marginBottom: layout.space.lg,
    },
    iconRing: {
      flex: 1,
      borderRadius: 33,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.bg.elevated,
    },
    title: { ...typography.h1, fontSize: 24, color: colors.text.primary },
    subtitle: {
      ...typography.body,
      color: colors.text.secondary,
      textAlign: 'center',
      marginTop: layout.space.sm,
      marginBottom: layout.space.xl,
    },
    avatar: { width: 80, height: 80, borderRadius: 40, marginBottom: layout.space.sm },
    avatarPlaceholder: { backgroundColor: colors.border.subtle },
    name: { ...typography.h2, color: colors.text.primary },
    discipline: { ...typography.caption, color: colors.text.secondary, marginBottom: layout.space.xl },
    actions: { width: '100%', gap: layout.space.sm },
    skip: { paddingVertical: layout.space.md, alignItems: 'center' },
    skipText: { ...typography.body, color: colors.text.secondary },
  });
}
