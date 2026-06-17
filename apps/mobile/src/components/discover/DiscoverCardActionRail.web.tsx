import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { CreativeActionButton } from '@/components/ui/CreativeActionButton';
import { layout, iconButtonSizes } from '@/theme';
import type { DiscoverCardActionRailProps } from './DiscoverCardActionRail';

const ACTION_SIZE = iconButtonSizes.md;
const WEB_ACTION_ATTRS = { 'data-creaap-card-action': 'true' } as Record<string, string>;

/** Web — no GestureDetector (avoids findDOMNode deprecation). */
export function DiscoverCardActionRail({
  isFollowing,
  isSaved,
  onFollow,
  onSave,
  onCollaborate,
  onShare,
}: DiscoverCardActionRailProps) {
  const styles = useMemo(() => createStyles(), []);

  return (
    <View style={styles.actionRail} {...WEB_ACTION_ATTRS}>
      <CreativeActionButton
        action="follow"
        variant="overlay"
        size={ACTION_SIZE}
        active={isFollowing}
        onPress={onFollow}
      />
      <CreativeActionButton
        action="save"
        variant="overlay"
        size={ACTION_SIZE}
        active={isSaved}
        onPress={onSave}
      />
      <CreativeActionButton
        action="collaborate"
        variant="overlay"
        size={ACTION_SIZE}
        onPress={onCollaborate}
      />
      <CreativeActionButton
        action="share"
        variant="overlay"
        size={ACTION_SIZE}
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
