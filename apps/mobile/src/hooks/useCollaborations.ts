import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/services/api';
import { showSafeError } from '@/utils/safeError';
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
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collaborations'] });
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
    onError: (e) => showSafeError(e, 'No se pudo actualizar la solicitud'),
  });
}
