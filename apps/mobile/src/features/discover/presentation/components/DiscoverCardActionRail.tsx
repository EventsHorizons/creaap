import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { CreativeActionButton } from '@design-system/components/CreativeActionButton';
import { getInteractionRule } from '@features/social/domain/interaction-rules';
import { layout, iconButtonSizes } from '@design-system/theme';

const ACTION_SIZE = iconButtonSizes.md;

export interface DiscoverCardActionRailProps {
  isLiked: boolean;
  isSaved: boolean;
  loading?: {
    like?: boolean;
    save?: boolean;
    share?: boolean;
  };
  onLike: () => void;
  onSave: () => void;
  onShare: () => void;
}

/** Native — isolates button presses from parent pan gesture. */
export function DiscoverCardActionRail({
  isLiked,
  isSaved,
  loading = {},
  onLike,
  onSave,
  onShare,
}: DiscoverCardActionRailProps) {
  const nativeActionGesture = useMemo(() => Gesture.Native(), []);
  const styles = useMemo(() => createStyles(), []);
  const likeRule = getInteractionRule('like');
  const saveRule = getInteractionRule('save');

  return (
    <GestureDetector gesture={nativeActionGesture}>
      <View style={styles.actionRail}>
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
