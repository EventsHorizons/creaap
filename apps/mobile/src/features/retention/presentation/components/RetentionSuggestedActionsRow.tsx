import React, { useMemo } from 'react';
import { Text, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import type { RetentionHome } from '@creaap/types';
import { useTheme } from '@design-system/theme/ThemeContext';
import { createActionsStyles } from './retentionPanelStyles';

interface RetentionSuggestedActionsRowProps {
  actions: RetentionHome['suggestedActions'];
}

export function SuggestedActionsRow({ actions }: RetentionSuggestedActionsRowProps) {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createActionsStyles(colors), [colors]);

  if (actions.length === 0) return null;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scroll}
    >
      {actions.map((action) => (
        <Pressable
          key={action.id}
          style={styles.chip}
          onPress={() => router.push(action.route as never)}
          accessibilityRole="button"
        >
          <Text style={styles.chipLabel}>{action.label}</Text>
          <Text style={styles.chipReason}>{action.reason}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
