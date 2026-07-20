import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@core/api/api';
import { showSafeError } from '@shared/utils/safeError';
import { showInteractionFeedback } from '@shared/feedback/interactionFeedbackStore';
import type { CollaborationInbox, CollaborationItem } from '@creaap/types';

export function useCollaborationInbox() {
  return useQuery({
    queryKey: ['collaborations', 'inbox'],
    queryFn: () => apiFetch<CollaborationInbox>('/collaborations/inbox'),
  });
}

export function useRespondCollaboration() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, action }: { id: string; action: 'accept' | 'decline' | 'cancel' }) =>
      apiFetch<CollaborationItem>(`/collaborations/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ action }),
      }),
    onSuccess: (_data, { action }) => {
      queryClient.invalidateQueries({ queryKey: ['collaborations'] });
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      if (action === 'accept') showInteractionFeedback('Colaboración aceptada');
      else if (action === 'decline') showInteractionFeedback('Solicitud rechazada', 'neutral');
    },
    onError: (e) => showSafeError(e, 'No se pudo actualizar la solicitud'),
  });
}
