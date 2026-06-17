import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/services/api';
import type {
  CollaborationItem,
  PaginatedResponse,
  PostComment,
  ProfileSummary,
  SocialActivityItem,
} from '@creaap/types';

export function useFollowers(username: string, enabled = true) {
  return useInfiniteQuery({
    queryKey: ['social', 'followers', username],
    enabled: enabled && !!username,
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) => {
      const qs = new URLSearchParams();
      if (pageParam) qs.set('cursor', pageParam);
      const suffix = qs.toString() ? `?${qs.toString()}` : '';
      return apiFetch<PaginatedResponse<ProfileSummary>>(
        `/social/profiles/${username}/followers${suffix}`,
      );
    },
    getNextPageParam: (last) => (last.hasMore ? last.nextCursor ?? undefined : undefined),
  });
}

export function useFollowing(username: string, enabled = true) {
  return useInfiniteQuery({
    queryKey: ['social', 'following', username],
    enabled: enabled && !!username,
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) => {
      const qs = new URLSearchParams();
      if (pageParam) qs.set('cursor', pageParam);
      const suffix = qs.toString() ? `?${qs.toString()}` : '';
      return apiFetch<PaginatedResponse<ProfileSummary>>(
        `/social/profiles/${username}/following${suffix}`,
      );
    },
    getNextPageParam: (last) => (last.hasMore ? last.nextCursor ?? undefined : undefined),
  });
}

export function useCollaborations(username: string, enabled = true) {
  return useQuery({
    queryKey: ['social', 'collaborations', username],
    enabled: enabled && !!username,
    queryFn: () =>
      apiFetch<{ data: CollaborationItem[] }>(`/social/profiles/${username}/collaborations`),
  });
}

export function usePostComments(postId: string, enabled = true) {
  return useInfiniteQuery({
    queryKey: ['social', 'comments', postId],
    enabled: enabled && !!postId,
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) => {
      const qs = new URLSearchParams();
      if (pageParam) qs.set('cursor', pageParam);
      const suffix = qs.toString() ? `?${qs.toString()}` : '';
      return apiFetch<PaginatedResponse<PostComment>>(`/social/posts/${postId}/comments${suffix}`);
    },
    getNextPageParam: (last) => (last.hasMore ? last.nextCursor ?? undefined : undefined),
  });
}

export function useAddComment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ postId, body }: { postId: string; body: string }) =>
      apiFetch<PostComment>(`/social/posts/${postId}/comments`, {
        method: 'POST',
        body: JSON.stringify({ body }),
      }),
    onSuccess: (_data, { postId }) => {
      qc.invalidateQueries({ queryKey: ['social', 'comments', postId] });
      qc.invalidateQueries({ queryKey: ['feed'] });
      qc.invalidateQueries({ queryKey: ['social', 'activity'] });
    },
  });
}

export function useSocialActivity() {
  return useQuery({
    queryKey: ['social', 'activity'],
    queryFn: () => apiFetch<{ data: SocialActivityItem[] }>('/social/activity'),
    refetchInterval: 60_000,
  });
}
