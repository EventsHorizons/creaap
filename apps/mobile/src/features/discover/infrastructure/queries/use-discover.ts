import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { SwipePayload } from '@creaap/types';
import { discoverApiRepository } from '../repositories/discover-api.repository';

const repo = discoverApiRepository;

export function useDiscoverQueue() {
  return useQuery({
    queryKey: ['discovery', 'queue'],
    queryFn: () => repo.getQueue(15),
    staleTime: 60_000,
    gcTime: 10 * 60_000,
  });
}

export function useDiscoverImpression() {
  return useMutation({
    mutationFn: (payload: { profileId: string; dwellMs: number }) =>
      repo.trackImpression(payload.profileId, payload.dwellMs),
  });
}

export function useSwipe() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: SwipePayload) => repo.recordSwipe(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['matches'] });
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
}

export function useProfile(username: string, enabled = true) {
  return useQuery({
    queryKey: ['profile', username],
    queryFn: () => repo.getProfileByUsername(username),
    enabled: enabled && !!username,
    staleTime: 90_000,
    refetchOnMount: false,
  });
}
