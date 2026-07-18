import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { prisma } from '../../prisma/prisma.service';

export type SocialNotificationType =
  | 'FOLLOW'
  | 'LIKE'
  | 'COMMENT'
  | 'COLLABORATION'
  | 'MATCH'
  | 'SAVE';

@Injectable()
export class SocialNotificationsService {
  async notify(
    userId: string,
    payload: {
      type: SocialNotificationType;
      title: string;
      body?: string;
      data?: Record<string, unknown>;
    },
  ) {
    if (!userId) return;
    await prisma.notification.create({
      data: {
        userId,
        type: payload.type,
        title: payload.title,
        body: payload.body,
        data: (payload.data ?? {}) as Prisma.InputJsonValue,
      },
    });
  }

  async notifyFollow(followerId: string, targetUserId: string) {
    if (followerId === targetUserId) return;
    const follower = await prisma.profile.findUnique({ where: { userId: followerId } });
    if (!follower) return;
    await this.notify(targetUserId, {
      type: 'FOLLOW',
      title: `${follower.displayName} empezó a seguirte`,
      body: 'Nuevo seguidor · entra a su perfil para conectar',
      data: { profileId: follower.id, username: follower.username, userId: followerId },
    });
  }

  async notifyPostLike(likerId: string, postId: string) {
    const [liker, post] = await Promise.all([
      prisma.profile.findUnique({ where: { userId: likerId } }),
      prisma.post.findUnique({ where: { id: postId }, select: { authorId: true, title: true } }),
    ]);
    if (!liker || !post || post.authorId === likerId) return;
    await this.notify(post.authorId, {
      type: 'LIKE',
      title: `${liker.displayName} le dio me gusta a tu publicación`,
      body: post.title ?? undefined,
      data: { postId, username: liker.username, profileId: liker.id },
    });
  }

  async notifyComment(commenterId: string, postId: string, commentBody: string) {
    const [commenter, post] = await Promise.all([
      prisma.profile.findUnique({ where: { userId: commenterId } }),
      prisma.post.findUnique({ where: { id: postId }, select: { authorId: true, title: true } }),
    ]);
    if (!commenter || !post || post.authorId === commenterId) return;
    await this.notify(post.authorId, {
      type: 'COMMENT',
      title: `${commenter.displayName} comentó tu publicación`,
      body: commentBody.slice(0, 120),
      data: { postId, username: commenter.username, profileId: commenter.id },
    });
  }

  async notifyCollaboration(fromUserId: string, toUserId: string, collaborationId: string) {
    if (fromUserId === toUserId) return;
    const from = await prisma.profile.findUnique({ where: { userId: fromUserId } });
    if (!from) return;
    await this.notify(toUserId, {
      type: 'COLLABORATION',
      title: `${from.displayName} te invitó a colaborar`,
      body: 'Propuesta de proyecto creativo',
      data: {
        username: from.username,
        profileId: from.id,
        userId: fromUserId,
        collaborationId,
        route: '/collaborations',
      },
    });
  }
}
