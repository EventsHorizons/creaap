import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/services/api';
import type {
  DiscoverCard,
  SwipePayload,
  SwipeResponse,
  ProfileDetail,
} from '@creaap/types';

function normalizeProfile(data: ProfileDetail): ProfileDetail {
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

export function useDiscoverQueue() {
  return useQuery({
    queryKey: ['discovery', 'queue'],
    queryFn: () =>
      apiFetch<{ data: DiscoverCard[]; hasMore: boolean }>('/discovery/queue?limit=15'),
    staleTime: 60_000,
    gcTime: 10 * 60_000,
  });
}

export function useDiscoverImpression() {
  return useMutation({
    mutationFn: (payload: { profileId: string; dwellMs: number }) =>
      apiFetch<{ tracked: boolean }>('/discovery/impression', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
  });
}

export function useSwipe() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: SwipePayload) =>
      apiFetch<SwipeResponse>('/swipes', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['matches'] });
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
}

export function useProfile(username: string, enabled = true) {
  return useQuery({
    queryKey: ['profile', username],
    queryFn: async () => {
      const data = await apiFetch<ProfileDetail>(`/profiles/${username}`);
      return normalizeProfile(data);
    },
    enabled: enabled && !!username,
    staleTime: 90_000,
    refetchOnMount: false,
  });
}
