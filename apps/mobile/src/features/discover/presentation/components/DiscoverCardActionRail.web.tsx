import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { CreativeActionButton } from '@design-system/components/CreativeActionButton';
import { getInteractionRule } from '@features/social/domain/interaction-rules';
import { layout, iconButtonSizes } from '@design-system/theme';
import type { DiscoverCardActionRailProps } from './DiscoverCardActionRail';

const ACTION_SIZE = iconButtonSizes.md;
const WEB_ACTION_ATTRS = { 'data-creaap-card-action': 'true' } as Record<string, string>;

export function DiscoverCardActionRail({
  isLiked,
  isSaved,
  loading = {},
  onLike,
  onSave,
  onShare,
}: DiscoverCardActionRailProps) {
  const styles = useMemo(() => createStyles(), []);
  const likeRule = getInteractionRule('like');
  const saveRule = getInteractionRule('save');

  return (
    <View style={styles.actionRail} {...WEB_ACTION_ATTRS}>
      <CreativeActionButton
        action="like"
        variant="overlay"
        size={ACTION_SIZE}
        active={isLiked}
        loading={loading.like}
        disabled={loading.like}
        onPress={onLike}
        accessibilityLabel={isLiked ? likeRule.activeLabel ?? 'Te gusta' : likeRule.label}
      />
      <CreativeActionButton
        action="save"
        variant="overlay"
        size={ACTION_SIZE}
        active={isSaved}
        loading={loading.save}
        disabled={loading.save}
        onPress={onSave}
        accessibilityLabel={isSaved ? saveRule.activeLabel : saveRule.label}
      />
      <CreativeActionButton
        action="share"
        variant="overlay"
        size={ACTION_SIZE}
        loading={loading.share}
        disabled={loading.share}
        onPress={onShare}
      />
    </View>
  );
}

function createStyles() {
  return StyleSheet.create({
    actionRail: {
      alignItems: 'center',
      gap: layout.space.sm,
      paddingBottom: 2,
    },
  });
}
