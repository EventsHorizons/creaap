import React, { useState, useCallback, useEffect } from 'react';
import { ContentActionBar } from '@features/social/presentation/components/interactions/ContentActionBar';
import { useLikePost } from '@features/feed/infrastructure/queries/useFeed';

interface ProfilePostActionBarProps {
  postId?: string;
  title?: string | null;
  onSave?: () => void;
  onCollaborate?: () => void;
  onComment?: () => void;
  saved?: boolean;
  liked?: boolean;
}

export function ProfilePostActionBar({
  postId,
  title,
  onSave,
  onCollaborate,
  onComment,
  saved = false,
  liked: likedProp = false,
}: ProfilePostActionBarProps) {
  const likePost = useLikePost();
  const [liked, setLiked] = useState(likedProp);

  useEffect(() => {
    setLiked(likedProp);
  }, [likedProp]);

  const handleLike = useCallback(() => {
    if (!postId) return;
    const prev = liked;
    const next = !prev;
    setLiked(next);
    likePost.mutate(
      { postId, like: next },
      { onError: () => setLiked(prev) },
    );
  }, [postId, liked, likePost]);

  return (
    <ContentActionBar
      actions={['like', 'comment', 'share', 'save', 'collaborate']}
      states={{ like: liked, save: saved }}
      onLike={postId ? handleLike : undefined}
      onComment={postId ? onComment : undefined}
      onSave={onSave}
      onCollaborate={onCollaborate}
      shareMessage={title ? `${title} · Creaap` : 'Mira esto en Creaap'}
      shareUrl={postId ? `https://creaap.app/post/${postId}` : undefined}
    />
  );
}
