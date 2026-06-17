import { Dimensions } from 'react-native';
import type { DiscoverCard } from '@creaap/types';

export interface ArtistSwipeCardProps {
  card: DiscoverCard;
  isActive: boolean;
  onSwipeRight: () => void;
  onSwipeLeft: () => void;
  onTap: () => void;
  onLongPress: () => void;
  onFollow: () => void;
  onSave: () => void;
  onCollaborate: () => void;
  onShare: () => void;
  isSaved?: boolean;
  isFollowing?: boolean;
}

export const SWIPE_CARD_WIDTH = Dimensions.get('window').width;
