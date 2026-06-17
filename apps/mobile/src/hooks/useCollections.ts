import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Alert } from 'react-native';
import { apiFetch } from '@/services/api';
import { fireInteractionHaptic } from '@/interactions/interactionRules';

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
      if (result.saved) {
        Alert.alert('Guardado', 'Añadido a tu colección de inspiración');
      }
    },
    onError: (err: Error) => {
      if (err.message === 'NO_COLLECTION') {
        Alert.alert('Sin colección', 'No tienes una colección disponible todavía.');
        return;
      }
      Alert.alert('Error', 'No se pudo actualizar el guardado');
    },
  });
}
