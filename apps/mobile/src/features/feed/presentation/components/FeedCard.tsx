import { memo, useMemo, useCallback } from 'react';
import { FeedCardPattern } from '@design-system/patterns/feed-card.pattern';
import { fireInteractionHaptic } from '@features/social/domain/interaction-rules';
import { ContentActionBar } from '@features/social/presentation/components/interactions/ContentActionBar';
import { useOptimisticToggle } from '@shared/hooks/useOptimisticToggle';
import type { FeedPost } from '@creaap/types';

export interface FeedCardProps {
  item: FeedPost;
  onAuthor: (username: string) => void;
  onComment: (postId: string) => void;
  onOpenPost?: (postId: string) => void;
  onLike: (postId: string, like: boolean) => Promise<void>;
  onSave: (postId: string, save: boolean) => Promise<void>;
}

function FeedCardInner({
  item,
  onAuthor,
  onComment,
  onOpenPost,
  onLike,
  onSave,
}: FeedCardProps) {
  const mediaUri = item.thumbnailUrl ?? item.mediaUrl;
  const authorUsername = item.author?.username;

  const { active: liked, toggle: toggleLike } = useOptimisticToggle({
    initial: item.isLiked,
    onToggle: (next) => onLike(item.id, next),
  });

  const { active: saved, toggle: toggleSave } = useOptimisticToggle({
    initial: item.isSaved,
    onToggle: (next) => onSave(item.id, next),
  });

  const handleLike = useCallback(async () => {
    await fireInteractionHaptic('like');
    await toggleLike();
  }, [toggleLike]);

  const handleSave = useCallback(async () => {
    await toggleSave();
  }, [toggleSave]);

  const handleAuthor = useCallback(() => {
    if (authorUsername) onAuthor(authorUsername);
  }, [authorUsername, onAuthor]);

  const handleComment = useCallback(() => {
    onComment(item.id);
  }, [item.id, onComment]);

  const handleOpenPost = useCallback(() => {
    onOpenPost?.(item.id);
  }, [item.id, onOpenPost]);

  const actions = useMemo(
    () => (
      <ContentActionBar
        actions={['like', 'comment', 'share', 'save']}
        states={{ like: liked, save: saved }}
        onLike={handleLike}
        onComment={handleComment}
        onSave={handleSave}
        shareMessage={item.title ? `${item.title} · Creaap` : 'Mira esto en Creaap'}
        shareUrl={`https://creaap.app/post/${item.id}`}
      />
    ),
    [liked, saved, handleLike, handleComment, handleSave, item.title, item.id],
  );

  return (
    <FeedCardPattern
      displayName={item.author?.displayName ?? 'Creativo'}
      authorMeta={item.author?.disciplines[0] ?? ''}
      avatarUrl={item.author?.avatarUrl}
      mediaUri={mediaUri ?? undefined}
      title={item.title}
      body={item.body}
      tags={item.tags}
      matchReasons={item.matchReasons}
      actions={actions}
      onAuthorPress={authorUsername ? handleAuthor : undefined}
      onMediaPress={onOpenPost ? handleOpenPost : undefined}
    />
  );
}

export const FeedCard = memo(FeedCardInner, (prev, next) => {
  return (
    prev.item.id === next.item.id &&
    prev.item.isLiked === next.item.isLiked &&
    prev.item.isSaved === next.item.isSaved &&
    prev.item.likeCount === next.item.likeCount &&
    prev.item.title === next.item.title &&
    prev.item.mediaUrl === next.item.mediaUrl &&
    prev.item.thumbnailUrl === next.item.thumbnailUrl &&
    prev.onAuthor === next.onAuthor &&
    prev.onComment === next.onComment &&
    prev.onOpenPost === next.onOpenPost &&
    prev.onLike === next.onLike &&
    prev.onSave === next.onSave
  );
});
