import React, { useMemo, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { CreativeActionButton, type CreativeAction } from '@design-system/components/CreativeActionButton';
import { useTheme } from '@design-system/theme/ThemeContext';
import { hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { fireInteractionHaptic, getInteractionRule, type InteractionId } from '@features/social/domain/interaction-rules';
import { shareContent } from '@shared/utils/shareContent';

export type ContentActionId = 'like' | 'comment' | 'share' | 'save' | 'collaborate' | 'follow' | 'message';

export interface ContentActionBarProps {
  actions: ContentActionId[];
  states?: Partial<Record<ContentActionId, boolean>>;
  loading?: Partial<Record<ContentActionId, boolean>>;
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
  loading = {},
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
    if (shareUrl) {
      await shareContent({ title: shareMessage, url: shareUrl });
    }
    onShare?.();
  }, [shareMessage, shareUrl, onShare]);

  const handleComment = useCallback(async () => {
    await fireInteractionHaptic('comment');
    onComment?.();
  }, [onComment]);

  const handleSave = useCallback(async () => {
    await fireInteractionHaptic('save');
    onSave?.();
  }, [onSave]);

  const handleFollow = useCallback(async () => {
    await fireInteractionHaptic('follow');
    onFollow?.();
  }, [onFollow]);

  const handleCollaborate = useCallback(async () => {
    await fireInteractionHaptic('collaborate');
    onCollaborate?.();
  }, [onCollaborate]);

  const handlers: Record<ContentActionId, (() => void) | undefined> = {
    like: onLike,
    comment: handleComment,
    share: handleShare,
    save: onSave ? handleSave : undefined,
    collaborate: onCollaborate ? handleCollaborate : undefined,
    follow: onFollow ? handleFollow : undefined,
    message: onMessage,
  };

  return (
    <View style={styles.wrap}>
      {actions.map((actionId) => {
        const handler = handlers[actionId];
        if (!handler) return null;
        const rule = getInteractionRule(INTERACTION_ID[actionId]);
        const isActive = Boolean(states[actionId]);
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
            active={isActive}
            loading={Boolean(loading[actionId])}
            disabled={Boolean(loading[actionId])}
            onPress={handler}
            variant={variant}
            accessibilityLabel={isActive && rule.activeLabel ? rule.activeLabel : rule.label}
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
      gap: layout.space.sm,
      paddingVertical: layout.space.xs,
    },
    bordered: {
      borderTopWidth: hairlineWidth,
      borderTopColor: colors.border.subtle,
      paddingTop: layout.space.sm,
    },
  });
}
