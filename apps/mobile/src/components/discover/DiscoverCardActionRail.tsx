import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { CreativeActionButton } from '@/components/ui/CreativeActionButton';
import { layout, iconButtonSizes } from '@/theme';

const ACTION_SIZE = iconButtonSizes.md;

export interface DiscoverCardActionRailProps {
  isFollowing: boolean;
  isSaved: boolean;
  onFollow: () => void;
  onSave: () => void;
  onCollaborate: () => void;
  onShare: () => void;
}

/** Native — isolates button presses from parent pan gesture. */
export function DiscoverCardActionRail({
  isFollowing,
  isSaved,
  onFollow,
  onSave,
  onCollaborate,
  onShare,
}: DiscoverCardActionRailProps) {
  const nativeActionGesture = useMemo(() => Gesture.Native(), []);
  const styles = useMemo(() => createStyles(), []);

  return (
    <GestureDetector gesture={nativeActionGesture}>
      <View style={styles.actionRail}>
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
    </GestureDetector>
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
