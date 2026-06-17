import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/services/api';
import type { Match, Conversation, Message, Collection, CollectionDetail } from '@creaap/types';

export function useMatches() {
  return useQuery({
    queryKey: ['matches'],
    queryFn: () => apiFetch<Match[]>('/matches'),
  });
}

export function useConversations() {
  return useQuery({
    queryKey: ['conversations'],
    queryFn: () => apiFetch<Conversation[]>('/chat/conversations'),
  });
}

export function useMessages(conversationId: string) {
  return useQuery({
    queryKey: ['messages', conversationId],
    queryFn: () => apiFetch<Message[]>(`/chat/conversations/${conversationId}/messages`),
    enabled: !!conversationId,
    staleTime: 5_000,
    refetchInterval: 15_000,
    refetchIntervalInBackground: false,
  });
}

export function useMarkConversationRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (conversationId: string) =>
      apiFetch(`/chat/conversations/${conversationId}/read`, { method: 'POST' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
    },
  });
}

export function useCollections() {
  return useQuery({
    queryKey: ['collections'],
    queryFn: () => apiFetch<Collection[]>('/collections'),
  });
}

export function useCollectionDetail(collectionId: string | undefined) {
  return useQuery({
    queryKey: ['collections', collectionId],
    queryFn: () => apiFetch<CollectionDetail>(`/collections/${collectionId}`),
    enabled: Boolean(collectionId),
  });
}
