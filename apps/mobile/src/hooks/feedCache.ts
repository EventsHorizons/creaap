import type { InfiniteData, QueryClient } from '@tanstack/react-query';
import type { FeedPost, PaginatedResponse } from '@creaap/types';

type FeedPatch = Partial<Pick<FeedPost, 'isLiked' | 'isSaved' | 'likeCount'>>;

export function patchFeedPostInCache(queryClient: QueryClient, postId: string, patch: FeedPatch) {
  queryClient.setQueriesData<InfiniteData<PaginatedResponse<FeedPost>>>(
    { queryKey: ['feed'] },
    (old) => {
      if (!old) return old;
      return {
        ...old,
        pages: old.pages.map((page) => ({
          ...page,
          data: page.data.map((post) => (post.id === postId ? { ...post, ...patch } : post)),
        })),
      };
    },
  );

  queryClient.setQueryData<FeedPost>(['feed', 'post', postId], (old) =>
    old ? { ...old, ...patch } : old,
  );
}
