import { apiFetch } from '@core/api/api';
import type { DiscoverCard, ProfileDetail, SwipePayload, SwipeResponse } from '@creaap/types';
import type { DiscoverRepository } from '../../domain/ports/discover.repository';
import { normalizeProfile } from '../../domain/normalize-profile';

export const discoverApiRepository: DiscoverRepository = {
  getQueue(limit) {
    return apiFetch<{ data: DiscoverCard[]; hasMore: boolean }>(
      `/discovery/queue?limit=${limit}`,
    );
  },

  trackImpression(profileId, dwellMs) {
    return apiFetch<{ tracked: boolean }>('/discovery/impression', {
      method: 'POST',
      body: JSON.stringify({ profileId, dwellMs }),
    });
  },

  recordSwipe(payload) {
    return apiFetch<SwipeResponse>('/swipes', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async getProfileByUsername(username) {
    const data = await apiFetch<ProfileDetail>(`/profiles/${username}`);
    return normalizeProfile(data);
  },
};

export { normalizeProfile };
