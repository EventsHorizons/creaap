import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { CreativeDnaDocument, CreativeIntentUpdate } from '@creaap/types';
import { apiFetch } from '@/services/api';

type IntentResponse = { dna: CreativeDnaDocument | null; summary: string | null };

export function useCreativeIdentity(enabled = true) {
  return useQuery({
    queryKey: ['creative-identity', 'me'],
    queryFn: () => apiFetch<IntentResponse>('/creative-identity/me'),
    enabled,
    staleTime: 60_000,
  });
}

export function useUpsertCreativeIdentity() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (intent: CreativeIntentUpdate) =>
      apiFetch<IntentResponse>('/creative-identity/me', {
        method: 'PATCH',
        body: JSON.stringify({ intent }),
      }),
    onSuccess: (data) => {
      qc.setQueryData(['creative-identity', 'me'], data);
      void qc.invalidateQueries({ queryKey: ['discover'] });
      void qc.invalidateQueries({ queryKey: ['feed'] });
    },
  });
}
