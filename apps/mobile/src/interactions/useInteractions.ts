import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/services/api';
import { showSafeError } from '@/utils/safeError';
import { fireInteractionHaptic } from './interactionRules';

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
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      queryClient.invalidateQueries({ queryKey: ['social'] });
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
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
