import React, { useMemo, useCallback } from 'react';
import { View, StyleSheet, Share, Platform } from 'react-native';
import { CreativeActionButton, type CreativeAction } from '@/components/ui/CreativeActionButton';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, hairlineWidth } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { fireInteractionHaptic, getInteractionRule, type InteractionId } from '@/interactions/interactionRules';

export type ContentActionId = 'like' | 'comment' | 'share' | 'save' | 'collaborate' | 'follow' | 'message';

export interface ContentActionBarProps {
  /** Which actions to show, in order */
  actions: ContentActionId[];
  /** Active toggle states */
  states?: Partial<Record<ContentActionId, boolean>>;
  variant?: 'surface' | 'overlay';
  onLike?: () => void;
  onComment?: () => void;
  onShare?: () => void;
  onSave?: () => void;
  onCollaborate?: () => void;
  onFollow?: () => void;
  onMessage?: () => void;
  shareMessage?: string;
  shareUrl?: string;
}

const ACTION_MAP: Record<ContentActionId, CreativeAction> = {
  like: 'like',
  comment: 'message',
  share: 'share',
  save: 'save',
  collaborate: 'collaborate',
  follow: 'follow',
  message: 'message',
};

const INTERACTION_ID: Record<ContentActionId, InteractionId> = {
  like: 'like',
  comment: 'comment',
  share: 'share',
  save: 'save',
  collaborate: 'collaborate',
  follow: 'follow',
  message: 'message',
};

export function ContentActionBar({
  actions,
  states = {},
  variant = 'surface',
  onLike,
  onComment,
  onShare,
  onSave,
  onCollaborate,
  onFollow,
  onMessage,
  shareMessage = 'Mira esto en Creaap',
  shareUrl,
}: ContentActionBarProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const handleShare = useCallback(async () => {
    await fireInteractionHaptic('share');
    try {
      await Share.share({
        message: shareMessage,
        url: shareUrl && Platform.OS === 'ios' ? shareUrl : undefined,
      });
    } catch {
      // dismissed
    }
    onShare?.();
  }, [shareMessage, shareUrl, onShare]);

  const handleComment = useCallback(async () => {
    await fireInteractionHaptic('comment');
    onComment?.();
  }, [onComment]);

  const handlers: Record<ContentActionId, (() => void) | undefined> = {
    like: onLike,
    comment: handleComment,
    share: handleShare,
    save: onSave,
    collaborate: onCollaborate,
    follow: onFollow,
    message: onMessage,
  };

  return (
    <View style={styles.wrap}>
      {actions.map((actionId) => {
        const handler = handlers[actionId];
        if (!handler) return null;
        const rule = getInteractionRule(INTERACTION_ID[actionId]);
        const accent =
          rule.activeFeedback === 'wave'
            ? 'wave'
            : rule.activeFeedback === 'amethyst'
              ? 'amethyst'
              : 'coral';

        return (
          <CreativeActionButton
            key={actionId}
            action={ACTION_MAP[actionId]}
            active={states[actionId]}
            onPress={handler}
            variant={variant}
            accessibilityLabel={rule.label}
            accent={actionId === 'collaborate' || actionId === 'follow' ? 'wave' : accent}
          />
        );
      })}
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.sm,
      paddingVertical: spacing.xs,
      ...(colors.bg?.primary
        ? {}
        : {}),
    },
    bordered: {
      borderTopWidth: hairlineWidth,
      borderTopColor: colors.border.subtle,
      paddingTop: spacing.sm,
    },
  });
}
