import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/services/api';
import { fireInteractionHaptic } from '@/interactions/interactionRules';
import { showInteractionFeedback } from '@/stores/interactionFeedbackStore';
import { showSafeError } from '@/utils/safeError';
export function useSaveToCollection() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      profileId?: string;
      postId?: string;
      mediaUrl?: string;
      save?: boolean;
    }) => {
      const save = data.save ?? true;
      await fireInteractionHaptic('save');

      if (!save) {
        await apiFetch('/collections/items', {
          method: 'DELETE',
          body: JSON.stringify({
            profileId: data.profileId,
            postId: data.postId,
          }),
        });
        return { saved: false };
      }

      const collections = await apiFetch<{ id: string }[]>('/collections');
      const collection = collections[0];
      if (!collection) {
        throw new Error('NO_COLLECTION');
      }

      await apiFetch(`/collections/${collection.id}/items`, {
        method: 'POST',
        body: JSON.stringify({
          profileId: data.profileId,
          postId: data.postId,
          mediaUrl: data.mediaUrl,
        }),
      });
      return { saved: true };
    },
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      queryClient.invalidateQueries({ queryKey: ['discovery'] });
      showInteractionFeedback(result.saved ? 'Guardado en tu colección' : 'Quitado de guardados');
    },
    onError: (err: Error) => {
      if (err.message === 'NO_COLLECTION') {
        showInteractionFeedback('Sin colección disponible', 'neutral');
        return;
      }
      showSafeError(err, 'No se pudo actualizar el guardado');
    },
  });
}

