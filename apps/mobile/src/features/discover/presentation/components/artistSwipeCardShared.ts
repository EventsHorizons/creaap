import { Dimensions } from 'react-native';
import type { DiscoverCard } from '@creaap/types';
import type { DiscoverCardActionRailProps } from './DiscoverCardActionRail';

export interface ArtistSwipeCardProps {
  card: DiscoverCard;
  isActive: boolean;
  onSwipeRight: () => void;
  onSwipeLeft: () => void;
  onTap: () => void;
  onLongPress: () => void;
  onLike: () => void;
  onSave: () => void;
  onShare: () => void;
  isSaved?: boolean;
  isLiked?: boolean;
  actionLoading?: DiscoverCardActionRailProps['loading'];
}

export const SWIPE_CARD_WIDTH = Dimensions.get('window').width;
