import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/services/api';
import { showSafeError } from '@/utils/safeError';
import { fireInteractionHaptic } from './interactionRules';
import { showInteractionFeedback } from '@/stores/interactionFeedbackStore';

export function useFollowProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ profileId, follow }: { profileId: string; follow: boolean }) => {
      await fireInteractionHaptic('follow');
      return apiFetch<{ following: boolean }>(
        `/interactions/profiles/${profileId}/follow`,
        { method: follow ? 'POST' : 'DELETE' },
      );
    },
    onSuccess: (_data, { profileId, follow }) => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      queryClient.invalidateQueries({ queryKey: ['social'] });
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      if (follow) {
        showInteractionFeedback('Siguiendo');
      }
    },
    onError: (e) => showSafeError(e, 'No se pudo actualizar el seguimiento'),
  });
}

export function useTrackCollaboration() {
  return useMutation({
    mutationFn: (targetUserId: string) =>
      apiFetch(`/interactions/users/${targetUserId}/collaborate`, { method: 'POST' }),
  });
}
