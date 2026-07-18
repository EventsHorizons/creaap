import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';
import { RecommendationService } from '../recommendations/recommendation.service';
import { SocialNotificationsService } from '../social/social-notifications.service';
import { TrustService } from '../trust/trust.service';
import { GrowthService } from '../growth/growth.service';
import { GROWTH_EVENTS } from '../growth/growth.events';

@Injectable()
export class InteractionsService {
  constructor(
    private recommendations: RecommendationService,
    private socialNotifications: SocialNotificationsService,
    private trust: TrustService,
    private growth: GrowthService,
  ) {}

  async followProfile(actorId: string, profileId: string) {
    const profile = await prisma.profile.findUnique({ where: { id: profileId } });
    if (!profile) throw new NotFoundException('Profile not found');
    if (profile.userId === actorId) {
      throw new BadRequestException('Cannot follow yourself');
    }
    await this.trust.assertCanInteract(actorId, profile.userId);

    const existing = await prisma.follow.findUnique({
      where: {
        followerId_followingId: { followerId: actorId, followingId: profile.userId },
      },
    });

    if (!existing) {
      await prisma.follow.create({
        data: { followerId: actorId, followingId: profile.userId },
      });
      await this.socialNotifications.notifyFollow(actorId, profile.userId);
      void this.growth.track(actorId, GROWTH_EVENTS.first_follow, { profileId });
    }

    await this.recommendations.trackFollow(actorId, profileId);
    return { following: true };
  }

  async unfollowProfile(actorId: string, profileId: string) {
    const profile = await prisma.profile.findUnique({ where: { id: profileId } });
    if (!profile) throw new NotFoundException('Profile not found');

    await prisma.follow.deleteMany({
      where: { followerId: actorId, followingId: profile.userId },
    });
    return { following: false };
  }

  async likePost(userId: string, postId: string) {
    const post = await prisma.post.findUnique({
      where: { id: postId },
      include: { author: { include: { profile: true } } },
    });
    if (!post) throw new NotFoundException('Post not found');

    const existing = await prisma.postLike.findUnique({
      where: { userId_postId: { userId, postId } },
    });

    if (!existing) {
      await prisma.postLike.create({ data: { userId, postId } });
      await this.socialNotifications.notifyPostLike(userId, postId);
    }

    await this.recommendations.trackPostLike(userId, post);
    const likeCount = await prisma.postLike.count({ where: { postId } });
    return { liked: true, likeCount };
  }

  async unlikePost(userId: string, postId: string) {
    await prisma.postLike.deleteMany({ where: { userId, postId } });
    const likeCount = await prisma.postLike.count({ where: { postId } });
    return { liked: false, likeCount };
  }

  async trackCollaboration(actorId: string, targetUserId: string) {
    if (actorId === targetUserId) {
      throw new BadRequestException('Cannot collaborate with yourself');
    }
    await this.trust.assertCanInteract(actorId, targetUserId);

    const existing = await prisma.collaborationRequest.findFirst({
      where: {
        fromUserId: actorId,
        toUserId: targetUserId,
        status: 'PENDING',
      },
    });

    if (!existing) {
      const created = await prisma.collaborationRequest.create({
        data: { fromUserId: actorId, toUserId: targetUserId },
      });
      await this.socialNotifications.notifyCollaboration(actorId, targetUserId, created.id);
      void this.growth.track(actorId, GROWTH_EVENTS.first_collaboration_request, {
        collaborationId: created.id,
      });
    } else {
      await this.socialNotifications.notifyCollaboration(actorId, targetUserId, existing.id);
    }

    const profile = await prisma.profile.findUnique({ where: { userId: targetUserId } });
    if (profile) {
      await this.recommendations.trackCollaboration(actorId, profile.id);
    }
    return { tracked: true };
  }
}
