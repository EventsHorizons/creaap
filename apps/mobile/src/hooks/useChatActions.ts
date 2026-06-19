import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Alert } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { apiFetch } from '@/services/api';
import { fireInteractionHaptic } from '@/interactions/interactionRules';
import { useTrackCollaboration } from '@/interactions/useInteractions';
import { showSafeError } from '@/utils/safeError';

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
  const router = useRouter();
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
      Alert.alert(
        'Propuesta enviada',
        'La solicitud aparece en Colaboraciones. Si la aceptan, podréis hablar por mensajes.',
        [
          { text: 'Ver Colaboraciones', onPress: () => router.push('/collaborations' as Href) },
          { text: 'Entendido', style: 'cancel' },
        ],
      );
    },
    onError: (e) => {
      showSafeError(e, 'No se pudo enviar la propuesta de colaboración');
    },
  });
}
