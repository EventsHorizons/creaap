import React from 'react';
import type { ViewStyle, StyleProp } from 'react-native';
import type { DiscoverCard } from '@creaap/types';
import { SkillTags } from '@design-system/components/SkillTags';
import {
  DiscoverCardShell,
  DiscoverIdentityBlock,
  MatchReasonHint,
} from '@design-system/patterns';
import { INTERACTION_RULES } from '@features/social/domain/interaction-rules';
import { SWIPE_CARD_WIDTH } from './artistSwipeCardShared';
import { DiscoverCardActionRail } from './DiscoverCardActionRail';
import type { DiscoverCardActionRailProps } from './DiscoverCardActionRail';

export interface ArtistSwipeCardBodyProps {
  card: DiscoverCard;
  onTap: () => void;
  onLongPress: () => void;
  onLike: () => void;
  onSave: () => void;
  onShare: () => void;
  isSaved?: boolean;
  isLiked?: boolean;
  actionLoading?: DiscoverCardActionRailProps['loading'];
  media: React.ReactNode;
  shellStyle?: StyleProp<ViewStyle>;
  likeEdgeStyle?: StyleProp<ViewStyle>;
  inspireEdgeStyle?: StyleProp<ViewStyle>;
  pointerProps?: Record<string, unknown>;
  pointerStyle?: ViewStyle;
}

export function ArtistSwipeCardBody({
  card,
  onTap,
  onLongPress,
  onLike,
  onSave,
  onShare,
  isSaved = false,
  isLiked = false,
  actionLoading,
  media,
  shellStyle,
  likeEdgeStyle,
  inspireEdgeStyle,
  pointerProps,
  pointerStyle,
}: ArtistSwipeCardBodyProps) {
  const primaryDiscipline = card.disciplines[0]?.toLowerCase() ?? 'creative';
  const tagList = card.tags.length > 0 ? card.tags : card.disciplines.slice(1);

  return (
    <DiscoverCardShell
      width={SWIPE_CARD_WIDTH}
      onTap={onTap}
      onLongPress={onLongPress}
      accessibilityLabel={`Ver perfil de ${card.displayName}`}
      media={media}
      likeEdgeLabel={INTERACTION_RULES.swipe_right.label}
      inspireEdgeLabel={INTERACTION_RULES.swipe_left.label}
      shellStyle={shellStyle}
      likeEdgeStyle={likeEdgeStyle}
      inspireEdgeStyle={inspireEdgeStyle}
      pointerProps={pointerProps}
      pointerStyle={pointerStyle}
      bottomContent={
        <>
          <DiscoverIdentityBlock
            displayName={card.displayName}
            discipline={primaryDiscipline}
            bio={card.bio}
            avatarUrl={card.avatarUrl}
            onPress={onTap}
          >
            <MatchReasonHint reasons={card.matchReasons} inverted />
            {tagList.length > 0 ? <SkillTags tags={tagList} maxVisible={3} inverted /> : null}
          </DiscoverIdentityBlock>

          <DiscoverCardActionRail
            isLiked={isLiked}
            isSaved={isSaved}
            loading={actionLoading}
            onLike={onLike}
            onSave={onSave}
            onShare={onShare}
          />
        </>
      }
    />
  );
}
