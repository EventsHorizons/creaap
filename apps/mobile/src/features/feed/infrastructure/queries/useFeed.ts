import { useQuery, useMutation, useQueryClient, useInfiniteQuery, keepPreviousData } from '@tanstack/react-query';
import { apiFetch } from '@core/api/api';
import { showSafeError } from '@shared/utils/safeError';
import { showInteractionFeedback } from '@shared/feedback/interactionFeedbackStore';
import { patchFeedPostInCache } from '@features/feed/infrastructure/queries/feedCache';
import type { FeedPost, PaginatedResponse, PostType } from '@creaap/types';
import type { ContentVisibility } from '@features/profile/infrastructure/queries/usePortfolio';

export interface FeedFilters {
  q?: string;
  discipline?: string;
}

function buildFeedQuery(filters: FeedFilters, cursor?: string) {
  const params = new URLSearchParams();
  if (cursor) params.set('cursor', cursor);
  if (filters.q?.trim()) params.set('q', filters.q.trim());
  if (filters.discipline && filters.discipline !== 'Todos') {
    params.set('discipline', filters.discipline);
  }
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

export function useFeed(filters: FeedFilters = {}, enabled = true) {
  const normalized = {
    q: filters.q?.trim() ?? '',
    discipline: filters.discipline ?? 'Todos',
  };

  return useInfiniteQuery({
    queryKey: ['feed', normalized.q, normalized.discipline],
    queryFn: ({ pageParam }) =>
      apiFetch<PaginatedResponse<FeedPost>>(
        `/feed${buildFeedQuery(
          { q: normalized.q || undefined, discipline: normalized.discipline },
          pageParam,
        )}`,
      ),
    enabled,
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (last) => last.nextCursor ?? undefined,
    placeholderData: keepPreviousData,
    staleTime: 45_000,
    gcTime: 5 * 60_000,
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      type: PostType;
      title?: string;
      body?: string;
      mediaUrl?: string;
      mediaAssetId?: string;
      tags?: string[];
      visibility?: ContentVisibility;
    }) =>
      apiFetch('/feed', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['feed'] }),
  });
}

export function useLikePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ postId, like }: { postId: string; like: boolean }) =>
      apiFetch<{ liked: boolean; likeCount: number }>(
        `/interactions/posts/${postId}/like`,
        { method: like ? 'POST' : 'DELETE' },
      ),
    onSuccess: (data, { postId, like }) => {
      patchFeedPostInCache(queryClient, postId, {
        isLiked: like,
        likeCount: data.likeCount,
      });
    },
    onError: (e) => showSafeError(e, 'No se pudo registrar tu me gusta'),
  });
}

export function useSavePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ postId, save }: { postId: string; save: boolean }) =>
      apiFetch(`/feed/${postId}/save`, { method: save ? 'POST' : 'DELETE' }),
    onSuccess: (_data, { postId, save }) => {
      patchFeedPostInCache(queryClient, postId, { isSaved: save });
      showInteractionFeedback(save ? 'Guardado en tu biblioteca' : 'Quitado de guardados');
    },
    onError: (e) => showSafeError(e, 'No se pudo actualizar el guardado'),
  });
}

export function usePost(postId: string | undefined) {
  return useQuery({
    queryKey: ['feed', 'post', postId],
    queryFn: () => apiFetch<FeedPost>(`/feed/${postId}`),
    enabled: Boolean(postId),
    staleTime: 30_000,
  });
}

export function useUpdatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      postId,
      title,
      body,
    }: {
      postId: string;
      title?: string;
      body?: string;
    }) =>
      apiFetch(`/feed/${postId}`, {
        method: 'PATCH',
        body: JSON.stringify({ title, body }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
    onError: (e) => showSafeError(e, 'No se pudo actualizar la publicación'),
  });
}

export function useDeletePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (postId: string) => apiFetch(`/feed/${postId}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
    onError: (e) => showSafeError(e, 'No se pudo eliminar la publicación'),
  });
}
