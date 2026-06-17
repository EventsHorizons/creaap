import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';
import { toProfileSummary } from '../../common/utils/profile.mapper';
import { SocialNotificationsService } from './social-notifications.service';

@Injectable()
export class SocialService {
  constructor(private socialNotifications: SocialNotificationsService) {}

  private async resolveProfile(username: string) {
    const profile = await prisma.profile.findUnique({
      where: { username },
      include: { reputation: true },
    });
    if (!profile) throw new NotFoundException('Profile not found');
    return profile;
  }

  async getFollowers(username: string, limit = 30, cursor?: string) {
    const profile = await this.resolveProfile(username);
    const rows = await prisma.follow.findMany({
      where: {
        followingId: profile.userId,
        ...(cursor ? { id: { lt: cursor } } : {}),
      },
      orderBy: { createdAt: 'desc' },
      take: limit + 1,
      select: { id: true, followerId: true },
    });

    const hasMore = rows.length > limit;
    const slice = hasMore ? rows.slice(0, limit) : rows;
    const userIds = slice.map((row) => row.followerId);
    const users = userIds.length
      ? await prisma.user.findMany({
          where: { id: { in: userIds } },
          include: { profile: { include: { reputation: true } } },
        })
      : [];
    const userMap = new Map(users.map((u) => [u.id, u]));

    return {
      data: slice
        .map((row) => userMap.get(row.followerId)?.profile)
        .filter(Boolean)
        .map((p) => toProfileSummary({ ...p!, reputation: p!.reputation })),
      nextCursor: hasMore ? slice[slice.length - 1]?.id : null,
      hasMore,
    };
  }

  async getFollowing(username: string, limit = 30, cursor?: string) {
    const profile = await this.resolveProfile(username);
    const rows = await prisma.follow.findMany({
      where: {
        followerId: profile.userId,
        ...(cursor ? { id: { lt: cursor } } : {}),
      },
      orderBy: { createdAt: 'desc' },
      take: limit + 1,
      select: { id: true, followingId: true },
    });

    const hasMore = rows.length > limit;
    const slice = hasMore ? rows.slice(0, limit) : rows;
    const userIds = slice.map((row) => row.followingId);
    const users = userIds.length
      ? await prisma.user.findMany({
          where: { id: { in: userIds } },
          include: { profile: { include: { reputation: true } } },
        })
      : [];
    const userMap = new Map(users.map((u) => [u.id, u]));

    return {
      data: slice
        .map((row) => {
          const p = userMap.get(row.followingId)?.profile;
          return p ? toProfileSummary({ ...p, reputation: p.reputation }) : null;
        })
        .filter(Boolean),
      nextCursor: hasMore ? slice[slice.length - 1]?.id : null,
      hasMore,
    };
  }

  async getCollaborations(username: string, limit = 30) {
    const profile = await this.resolveProfile(username);
    const requests = await prisma.collaborationRequest.findMany({
      where: {
        OR: [{ fromUserId: profile.userId }, { toUserId: profile.userId }],
        status: { in: ['PENDING', 'ACCEPTED'] },
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: {
        fromUser: { include: { profile: { include: { reputation: true } } } },
        toUser: { include: { profile: { include: { reputation: true } } } },
      },
    });

    return {
      data: requests.map((r) => {
        const other =
          r.fromUserId === profile.userId ? r.toUser.profile : r.fromUser.profile;
        return {
          id: r.id,
          status: r.status,
          message: r.message,
          createdAt: r.createdAt.toISOString(),
          partner: other
            ? toProfileSummary({ ...other, reputation: other.reputation })
            : null,
        };
      }),
    };
  }

  async getPostComments(postId: string, limit = 30, cursor?: string) {
    const post = await prisma.post.findUnique({ where: { id: postId } });
    if (!post) throw new NotFoundException('Post not found');

    const comments = await prisma.postComment.findMany({
      where: {
        postId,
        ...(cursor ? { id: { lt: cursor } } : {}),
      },
      orderBy: { createdAt: 'desc' },
      take: limit + 1,
      include: {
        author: { include: { profile: { include: { reputation: true } } } },
      },
    });

    const hasMore = comments.length > limit;
    const slice = hasMore ? comments.slice(0, limit) : comments;

    return {
      data: slice.map((c) => ({
        id: c.id,
        body: c.body,
        createdAt: c.createdAt.toISOString(),
        author: c.author.profile
          ? toProfileSummary({ ...c.author.profile, reputation: c.author.profile.reputation })
          : null,
      })),
      nextCursor: hasMore ? slice[slice.length - 1]?.id : null,
      hasMore,
    };
  }

  async addComment(userId: string, postId: string, body: string) {
    const trimmed = body.trim();
    if (trimmed.length < 1) throw new ForbiddenException('Comment cannot be empty');

    const post = await prisma.post.findUnique({ where: { id: postId } });
    if (!post) throw new NotFoundException('Post not found');

    const comment = await prisma.postComment.create({
      data: { postId, authorId: userId, body: trimmed },
      include: {
        author: { include: { profile: { include: { reputation: true } } } },
      },
    });

    await prisma.recommendationEvent.create({
      data: {
        userId,
        eventType: 'COMMENT',
        entityType: 'POST',
        entityId: postId,
        metadata: { tags: post.tags, body: trimmed.slice(0, 200) },
      },
    });

    await this.socialNotifications.notifyComment(userId, postId, trimmed);

    return {
      id: comment.id,
      body: comment.body,
      createdAt: comment.createdAt.toISOString(),
      author: comment.author.profile
        ? toProfileSummary({
            ...comment.author.profile,
            reputation: comment.author.profile.reputation,
          })
        : null,
    };
  }

  async getActivityFeed(userId: string, limit = 40) {
    const profile = await prisma.profile.findUnique({ where: { userId } });
    if (!profile) return { data: [] };

    const myPostIds = (
      await prisma.post.findMany({
        where: { authorId: userId },
        select: { id: true },
        take: 100,
      })
    ).map((p) => p.id);

    const [follows, likes, comments, collabs] = await Promise.all([
      prisma.follow.findMany({
        where: { followingId: userId },
        orderBy: { createdAt: 'desc' },
        take: 15,
        select: { id: true, followerId: true, createdAt: true },
      }),
      myPostIds.length
        ? prisma.postLike.findMany({
            where: { postId: { in: myPostIds }, userId: { not: userId } },
            orderBy: { createdAt: 'desc' },
            take: 15,
            include: {
              user: { include: { profile: { include: { reputation: true } } } },
              post: { select: { id: true, title: true } },
            },
          })
        : Promise.resolve([]),
      myPostIds.length
        ? prisma.postComment.findMany({
            where: { postId: { in: myPostIds }, authorId: { not: userId } },
            orderBy: { createdAt: 'desc' },
            take: 15,
            include: {
              author: { include: { profile: { include: { reputation: true } } } },
              post: { select: { id: true, title: true } },
            },
          })
        : Promise.resolve([]),
      prisma.collaborationRequest.findMany({
        where: { toUserId: userId, status: 'PENDING' },
        orderBy: { createdAt: 'desc' },
        take: 10,
        include: { fromUser: { include: { profile: { include: { reputation: true } } } } },
      }),
    ]);

    const followerIds = follows.map((f) => f.followerId);
    const followerUsers = followerIds.length
      ? await prisma.user.findMany({
          where: { id: { in: followerIds } },
          include: { profile: { include: { reputation: true } } },
        })
      : [];
    const followerMap = new Map(followerUsers.map((u) => [u.id, u]));

    type ActivityItem = {
      id: string;
      type: string;
      title: string;
      subtitle?: string;
      createdAt: string;
      actor?: ReturnType<typeof toProfileSummary> | null;
      postId?: string;
      profileId?: string;
      username?: string;
    };

    const items: ActivityItem[] = [
      ...follows.map((f) => {
        const followerProfile = followerMap.get(f.followerId)?.profile;
        return {
          id: `follow-${f.id}`,
          type: 'FOLLOW',
          title: `${followerProfile?.displayName ?? 'Alguien'} te siguió`,
          createdAt: f.createdAt.toISOString(),
          actor: followerProfile
            ? toProfileSummary({ ...followerProfile, reputation: followerProfile.reputation })
            : null,
          profileId: followerProfile?.id,
          username: followerProfile?.username,
        };
      }),
      ...likes.map((l) => ({
        id: `like-${l.id}`,
        type: 'LIKE',
        title: `${l.user.profile?.displayName ?? 'Alguien'} le dio me gusta a tu publicación`,
        subtitle: l.post.title ?? undefined,
        createdAt: l.createdAt.toISOString(),
        actor: l.user.profile
          ? toProfileSummary({ ...l.user.profile, reputation: l.user.profile.reputation })
          : null,
        postId: l.postId,
        profileId: l.user.profile?.id,
        username: l.user.profile?.username,
      })),
      ...comments.map((c) => ({
        id: `comment-${c.id}`,
        type: 'COMMENT',
        title: `${c.author.profile?.displayName ?? 'Alguien'} comentó tu publicación`,
        subtitle: c.body.slice(0, 80),
        createdAt: c.createdAt.toISOString(),
        actor: c.author.profile
          ? toProfileSummary({ ...c.author.profile, reputation: c.author.profile.reputation })
          : null,
        postId: c.postId,
        profileId: c.author.profile?.id,
        username: c.author.profile?.username,
      })),
      ...collabs.map((c) => ({
        id: `collab-${c.id}`,
        type: 'COLLABORATION',
        title: `${c.fromUser.profile?.displayName ?? 'Alguien'} quiere colaborar`,
        subtitle: c.message ?? undefined,
        createdAt: c.createdAt.toISOString(),
        actor: c.fromUser.profile
          ? toProfileSummary({ ...c.fromUser.profile, reputation: c.fromUser.profile.reputation })
          : null,
        profileId: c.fromUser.profile?.id,
        username: c.fromUser.profile?.username,
      })),
    ];

    items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return { data: items.slice(0, limit) };
  }
}
