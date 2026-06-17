import { Injectable, NotFoundException } from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';

const DEFAULT_SETTINGS: Record<string, unknown> = {
  platformName: 'Creaap',
  maintenanceMode: false,
  allowRegistration: true,
  maxReportsPerDay: 10,
  requireEmailVerification: false,
  featuredDisciplines: ['Diseño', 'Fotografía', 'Música', 'Ilustración', 'Video'],
};

@Injectable()
export class AdminService {
  async getMe(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        role: true,
        status: true,
        profile: { select: { username: true, displayName: true } },
      },
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async getStats() {
    const weekAgo = new Date(Date.now() - 7 * 86_400_000);

    const [
      users,
      posts,
      matches,
      openReports,
      swipes,
      newUsersWeek,
      newPostsWeek,
      pendingVerifications,
      pendingCollabs,
      notificationsWeek,
      activeUsersWeek,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.post.count(),
      prisma.match.count({ where: { status: 'ACTIVE' } }),
      prisma.report.count({ where: { status: { in: ['OPEN', 'REVIEWING'] } } }),
      prisma.swipe.count(),
      prisma.user.count({ where: { createdAt: { gte: weekAgo } } }),
      prisma.post.count({ where: { createdAt: { gte: weekAgo } } }),
      prisma.verificationRequest.count({ where: { status: 'PENDING' } }),
      prisma.collaborationRequest.count({ where: { status: 'PENDING' } }),
      prisma.notification.count({ where: { createdAt: { gte: weekAgo } } }),
      prisma.user.count({ where: { lastActiveAt: { gte: weekAgo } } }),
    ]);

    const reportsByReason = await prisma.report.groupBy({
      by: ['reason'],
      _count: { id: true },
      where: { status: { in: ['OPEN', 'REVIEWING'] } },
    });

    const reportsByStatus = await prisma.report.groupBy({
      by: ['status'],
      _count: { id: true },
    });

    return {
      users,
      posts,
      matches,
      openReports,
      swipes,
      newUsersWeek,
      newPostsWeek,
      pendingVerifications,
      pendingCollabs,
      notificationsWeek,
      activeUsersWeek,
      reportsByReason: reportsByReason.map((r) => ({
        reason: r.reason,
        count: r._count.id,
      })),
      reportsByStatus: reportsByStatus.map((r) => ({
        status: r.status,
        count: r._count.id,
      })),
    };
  }

  async listUsers(page = 1, limit = 20, q?: string, status?: string, role?: string) {
    const skip = (page - 1) * limit;
    const where: Record<string, unknown> = {};

    if (q?.trim()) {
      where.OR = [
        { email: { contains: q.trim(), mode: 'insensitive' } },
        { profile: { username: { contains: q.trim(), mode: 'insensitive' } } },
        { profile: { displayName: { contains: q.trim(), mode: 'insensitive' } } },
      ];
    }
    if (status) where.status = status;
    if (role) where.role = role;

    const [data, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          profile: {
            select: {
              id: true,
              username: true,
              displayName: true,
              isVerified: true,
              avatarUrl: true,
            },
          },
        },
      }),
      prisma.user.count({ where }),
    ]);

    return {
      data: data.map((u) => ({
        id: u.id,
        email: u.email,
        role: u.role,
        status: u.status,
        createdAt: u.createdAt.toISOString(),
        lastActiveAt: u.lastActiveAt?.toISOString() ?? null,
        activeStreak: u.activeStreak,
        profile: u.profile,
      })),
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getUserDetail(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        profile: { include: { reputation: true } },
      },
    });
    if (!user) throw new NotFoundException('User not found');

    const [
      postsCount,
      reportsAgainst,
      reportsFiled,
      followersCount,
      followingCount,
      collabsSent,
      collabsReceived,
      verificationRequest,
    ] = await Promise.all([
      prisma.post.count({ where: { authorId: userId } }),
      prisma.report.count({
        where: {
          OR: [
            { targetType: 'USER', targetId: userId },
            ...(user.profile
              ? [{ targetType: 'PROFILE', targetId: user.profile.id }]
              : []),
          ],
        },
      }),
      prisma.report.count({ where: { reporterId: userId } }),
      prisma.follow.count({ where: { followingId: userId } }),
      prisma.follow.count({ where: { followerId: userId } }),
      prisma.collaborationRequest.count({ where: { fromUserId: userId } }),
      prisma.collaborationRequest.count({ where: { toUserId: userId } }),
      prisma.verificationRequest.findUnique({ where: { userId } }),
    ]);

    const recentPosts = await prisma.post.findMany({
      where: { authorId: userId },
      orderBy: { createdAt: 'desc' },
      take: 5,
      select: {
        id: true,
        type: true,
        title: true,
        visibility: true,
        createdAt: true,
      },
    });

    return {
      id: user.id,
      email: user.email,
      role: user.role,
      status: user.status,
      createdAt: user.createdAt.toISOString(),
      lastActiveAt: user.lastActiveAt?.toISOString() ?? null,
      activeStreak: user.activeStreak,
      onboardingCompleted: user.onboardingCompleted,
      profile: user.profile
        ? {
            id: user.profile.id,
            username: user.profile.username,
            displayName: user.profile.displayName,
            bio: user.profile.bio,
            disciplines: user.profile.disciplines,
            isVerified: user.profile.isVerified,
            visibility: user.profile.visibility,
            reputationScore: user.profile.reputation?.score ?? 0,
            reputationTier: user.profile.reputation?.tier ?? 'EMERGING',
          }
        : null,
      stats: {
        posts: postsCount,
        followers: followersCount,
        following: followingCount,
        reportsAgainst,
        reportsFiled,
        collabsSent,
        collabsReceived,
      },
      verificationRequest: verificationRequest
        ? {
            id: verificationRequest.id,
            status: verificationRequest.status,
            message: verificationRequest.message,
            createdAt: verificationRequest.createdAt.toISOString(),
          }
        : null,
      recentPosts: recentPosts.map((p) => ({
        ...p,
        createdAt: p.createdAt.toISOString(),
      })),
    };
  }

  async updateUserStatus(userId: string, status: 'ACTIVE' | 'SUSPENDED' | 'BANNED') {
    const user = await prisma.user.update({
      where: { id: userId },
      data: { status },
      select: {
        id: true,
        email: true,
        role: true,
        status: true,
        createdAt: true,
        profile: { select: { username: true, displayName: true } },
      },
    });
    return { ...user, createdAt: user.createdAt.toISOString() };
  }

  async updateUserRole(userId: string, role: 'CREATOR' | 'MODERATOR' | 'ADMIN') {
    return prisma.user.update({
      where: { id: userId },
      data: { role },
      select: { id: true, email: true, role: true, status: true },
    });
  }

  async listPosts(page = 1, limit = 20, q?: string) {
    const skip = (page - 1) * limit;
    const where: Record<string, unknown> = {};

    if (q?.trim()) {
      where.OR = [
        { title: { contains: q.trim(), mode: 'insensitive' } },
        { body: { contains: q.trim(), mode: 'insensitive' } },
      ];
    }

    const [rows, total] = await Promise.all([
      prisma.post.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          author: { include: { profile: { select: { username: true, displayName: true } } } },
          mediaAsset: true,
          _count: { select: { likes: true, comments: true } },
        },
      }),
      prisma.post.count({ where }),
    ]);

    return {
      data: rows.map((p) => ({
        id: p.id,
        type: p.type,
        title: p.title,
        body: p.body,
        visibility: p.visibility,
        tags: p.tags,
        createdAt: p.createdAt.toISOString(),
        likeCount: p._count.likes,
        commentCount: p._count.comments,
        author: {
          id: p.authorId,
          profile: p.author.profile,
        },
        mediaUrl: p.mediaAsset?.url ?? null,
      })),
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  async hidePost(postId: string) {
    const post = await prisma.post.update({
      where: { id: postId },
      data: { visibility: 'PRIVATE' },
      select: { id: true, visibility: true },
    });
    return post;
  }

  async deletePost(postId: string) {
    await prisma.post.delete({ where: { id: postId } });
    return { deleted: true };
  }

  async setProfileVerified(profileId: string, verified: boolean) {
    const profile = await prisma.profile.update({
      where: { id: profileId },
      data: { isVerified: verified },
      select: { id: true, username: true, isVerified: true, userId: true },
    });
    if (verified) {
      await prisma.verificationRequest.updateMany({
        where: { userId: profile.userId },
        data: { status: 'APPROVED' },
      });
    }
    return profile;
  }

  async listVerificationRequests(status = 'PENDING') {
    const rows = await prisma.verificationRequest.findMany({
      where: status === 'ALL' ? undefined : { status },
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: {
        user: {
          include: {
            profile: {
              select: {
                id: true,
                username: true,
                displayName: true,
                avatarUrl: true,
                disciplines: true,
                isVerified: true,
              },
            },
          },
        },
      },
    });

    return rows.map((r) => ({
      id: r.id,
      status: r.status,
      message: r.message,
      createdAt: r.createdAt.toISOString(),
      user: {
        id: r.user.id,
        email: r.user.email,
        profile: r.user.profile,
      },
    }));
  }

  async rejectVerification(requestId: string) {
    const req = await prisma.verificationRequest.update({
      where: { id: requestId },
      data: { status: 'REJECTED' },
      include: { user: { include: { profile: { select: { id: true } } } } },
    });
    if (req.user.profile) {
      await prisma.profile.update({
        where: { id: req.user.profile.id },
        data: { isVerified: false },
      });
    }
    return { id: req.id, status: req.status };
  }

  async listCollaborations(status?: string, page = 1, limit = 30) {
    const skip = (page - 1) * limit;
    const where = status ? { status: status as 'PENDING' | 'ACCEPTED' | 'DECLINED' | 'CANCELLED' } : {};

    const [rows, total] = await Promise.all([
      prisma.collaborationRequest.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          fromUser: { include: { profile: { select: { username: true, displayName: true } } } },
          toUser: { include: { profile: { select: { username: true, displayName: true } } } },
        },
      }),
      prisma.collaborationRequest.count({ where }),
    ]);

    return {
      data: rows.map((c) => ({
        id: c.id,
        status: c.status,
        message: c.message,
        createdAt: c.createdAt.toISOString(),
        from: {
          id: c.fromUserId,
          email: c.fromUser.email,
          profile: c.fromUser.profile,
        },
        to: {
          id: c.toUserId,
          email: c.toUser.email,
          profile: c.toUser.profile,
        },
      })),
      total,
      page,
    };
  }

  async updateCollaborationStatus(id: string, status: 'ACCEPTED' | 'DECLINED' | 'CANCELLED') {
    return prisma.collaborationRequest.update({
      where: { id },
      data: { status },
      select: { id: true, status: true },
    });
  }

  async listTags(category?: string) {
    const rows = await prisma.tag.findMany({
      where: category ? { category } : undefined,
      orderBy: [{ category: 'asc' }, { name: 'asc' }],
    });
    return rows.map((t) => ({ ...t, createdAt: t.createdAt.toISOString() }));
  }

  async createTag(data: { slug: string; name: string; category?: string }) {
    return prisma.tag.create({ data });
  }

  async updateTag(id: string, data: { name?: string; category?: string; slug?: string }) {
    return prisma.tag.update({ where: { id }, data });
  }

  async deleteTag(id: string) {
    await prisma.tag.delete({ where: { id } });
    return { deleted: true };
  }

  async getSettings() {
    const rows = await prisma.platformSetting.findMany();
    const stored = Object.fromEntries(rows.map((r) => [r.key, r.value]));
    return { ...DEFAULT_SETTINGS, ...stored };
  }

  async updateSettings(patch: Record<string, unknown>) {
    const entries = Object.entries(patch);
    await Promise.all(
      entries.map(([key, value]) =>
        prisma.platformSetting.upsert({
          where: { key },
          create: { key, value: value as object },
          update: { value: value as object },
        }),
      ),
    );
    return this.getSettings();
  }

  async listNotifications(page = 1, limit = 30) {
    const skip = (page - 1) * limit;
    const weekAgo = new Date(Date.now() - 7 * 86_400_000);

    const [data, total, byType] = await Promise.all([
      prisma.notification.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.notification.count(),
      prisma.notification.groupBy({
        by: ['type'],
        _count: { id: true },
        where: { createdAt: { gte: weekAgo } },
      }),
    ]);

    const userIds = [...new Set(data.map((n) => n.userId))];
    const users = userIds.length
      ? await prisma.user.findMany({
          where: { id: { in: userIds } },
          select: { id: true, email: true, profile: { select: { username: true } } },
        })
      : [];
    const userMap = new Map(users.map((u) => [u.id, u]));

    return {
      data: data.map((n) => ({
        id: n.id,
        type: n.type,
        title: n.title,
        body: n.body,
        readAt: n.readAt?.toISOString() ?? null,
        createdAt: n.createdAt.toISOString(),
        user: userMap.get(n.userId) ?? null,
      })),
      total,
      page,
      byTypeWeek: byType.map((t) => ({ type: t.type, count: t._count.id })),
    };
  }
}
