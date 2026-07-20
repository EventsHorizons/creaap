import type { ProfileDetail } from '@creaap/types';

/** Normalizes API profile payload with safe defaults for list/detail views. */
export function normalizeProfile(data: ProfileDetail): ProfileDetail {
  return {
    ...data,
    interests: data.interests ?? [],
    goals: data.goals ?? [],
    preferredFormats: data.preferredFormats ?? [],
    portfolioItems: data.portfolioItems ?? [],
    posts: data.posts ?? [],
    openToCollaborate: data.openToCollaborate ?? false,
    isFollowing: data.isFollowing ?? false,
    stats: data.stats ?? {
      followers: 0,
      following: 0,
      saved: 0,
      collaborations: 0,
      posts: data.posts?.length ?? 0,
      reputation: data.reputationScore ?? 0,
    },
  };
}
