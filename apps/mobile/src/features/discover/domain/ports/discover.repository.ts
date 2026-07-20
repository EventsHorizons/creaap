import type { DiscoverCard, SwipePayload, SwipeResponse, ProfileDetail } from '@creaap/types';

export interface DiscoverRepository {
  getQueue(limit: number): Promise<{ data: DiscoverCard[]; hasMore: boolean }>;
  trackImpression(profileId: string, dwellMs: number): Promise<{ tracked: boolean }>;
  recordSwipe(payload: SwipePayload): Promise<SwipeResponse>;
  getProfileByUsername(username: string): Promise<ProfileDetail>;
}
