import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@core/api/api';
import type {
  BlockedUserItem,
  CreateReportPayload,
  ProfileSummary,
  VerificationStatus,
} from '@creaap/types';
import { showSafeError, showSafeSuccess } from '@shared/utils/safeError';

export function useBlockedUsers() {
  return useQuery({
    queryKey: ['trust', 'blocks'],
    queryFn: () => apiFetch<{ data: BlockedUserItem[] }>('/trust/blocks'),
  });
}

export function useBlockUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (userId: string) =>
      apiFetch<{ blocked: boolean; user: ProfileSummary | null }>(`/trust/blocks/${userId}`, {
        method: 'POST',
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['trust', 'blocks'] });
      qc.invalidateQueries({ queryKey: ['profile'] });
      showSafeSuccess('Usuario bloqueado', 'Ya no podrá contactarte ni ver tu perfil.');
    },
    onError: (e) => showSafeError(e, 'No se pudo bloquear al usuario'),
  });
}

export function useUnblockUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (userId: string) =>
      apiFetch(`/trust/blocks/${userId}`, { method: 'DELETE' }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['trust', 'blocks'] });
      showSafeSuccess('Usuario desbloqueado');
    },
    onError: (e) => showSafeError(e, 'No se pudo desbloquear'),
  });
}

export function useReport() {
  return useMutation({
    mutationFn: (payload: CreateReportPayload) =>
      apiFetch<{ id: string; status: string; message?: string }>('/reports', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    onSuccess: () => {
      showSafeSuccess('Reporte enviado', 'Revisaremos tu reporte lo antes posible.');
    },
    onError: (e) => showSafeError(e, 'No se pudo enviar el reporte'),
  });
}

export function useVerificationStatus() {
  return useQuery({
    queryKey: ['trust', 'verification'],
    queryFn: () => apiFetch<VerificationStatus>('/trust/verification'),
  });
}

export function useRequestVerification() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (message?: string) =>
      apiFetch('/trust/verification', {
        method: 'POST',
        body: JSON.stringify({ message }),
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['trust', 'verification'] });
      showSafeSuccess('Solicitud enviada', 'Revisaremos tu perfil para verificación.');
    },
    onError: (e) => showSafeError(e, 'No se pudo enviar la solicitud'),
  });
}
