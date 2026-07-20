import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { apiFetch } from '@core/api/api';
import { fireInteractionHaptic } from '@features/social/domain/interaction-rules';
import { useTrackCollaboration } from '@features/social/infrastructure/queries/use-interactions';
import { showInteractionFeedback } from '@shared/feedback/interactionFeedbackStore';
import { showSafeError } from '@shared/utils/safeError';

export function useStartConversation() {
  const router = useRouter();

  return useMutation({
    mutationFn: async ({ otherUserId }: { otherUserId: string; displayName?: string }) => {
      await fireInteractionHaptic('message');
      return apiFetch<{ id: string }>(`/chat/conversations/with/${otherUserId}`, { method: 'POST' });
    },
    onSuccess: (conversation, { displayName }) => {
      const suffix = displayName ? `?title=${encodeURIComponent(displayName)}` : '';
      router.push(`/chat/${conversation.id}${suffix}`);
    },
    onError: (e) => {
      showSafeError(e, 'No se pudo abrir la conversación');
    },
  });
}

export function useRequestCollaboration() {
  const queryClient = useQueryClient();
  const trackCollaboration = useTrackCollaboration();

  return useMutation({
    mutationFn: async (otherUserId: string) => {
      await fireInteractionHaptic('collaborate');
      await trackCollaboration.mutateAsync(otherUserId);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['collaborations'] });
      void queryClient.invalidateQueries({ queryKey: ['notifications'] });
      showInteractionFeedback('Propuesta enviada · Colaboraciones');
    },
    onError: (e) => {
      showSafeError(e, 'No se pudo enviar la propuesta de colaboración');
    },
  });
}
