import { Injectable, NotFoundException } from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';
import { RecommendationService } from '../recommendations/recommendation.service';
import { BlockEnforcementService } from '../trust/block-enforcement.service';
import { toProfileSummary } from '../../common/utils/profile.mapper';
import { RetentionNotificationsService } from './retention-notifications.service';
import { GrowthService } from '../growth/growth.service';
import { GROWTH_EVENTS } from '../growth/growth.events';

function dateKey(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

function startOfDay(d = new Date()) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

function daysBetween(a: Date, b: Date) {
  const ms = startOfDay(b).getTime() - startOfDay(a).getTime();
  return Math.floor(ms / 86_400_000);
}

function dailySeed(userId: string, key: string) {
  let hash = 0;
  const str = `${userId}:${key}`;
  for (let i = 0; i < str.length; i++) hash = (hash * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(hash);
}

function shuffleWithSeed<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = seed;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

@Injectable()
export class RetentionService {
  constructor(
    private recommendations: RecommendationService,
    private blockEnforcement: BlockEnforcementService,
    private retentionNotifications: RetentionNotificationsService,
    private growth: GrowthService,
  ) {}

  async checkIn(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { lastActiveAt: true, activeStreak: true, lastStreakAt: true },
    });
    if (!user) throw new NotFoundException('User not found');

    const now = new Date();
    const today = startOfDay(now);
    const previousActive = user.lastActiveAt;
    const hoursAway = previousActive
      ? (now.getTime() - previousActive.getTime()) / 3_600_000
      : 0;

    let streak = user.activeStreak;
    let streakExtended = false;
    let isNewStreakDay = false;

    if (!user.lastStreakAt) {
      streak = 1;
      isNewStreakDay = true;
      streakExtended = true;
    } else {
      const gap = daysBetween(user.lastStreakAt, today);
      if (gap === 0) {
        // same calendar day
      } else if (gap === 1) {
        streak += 1;
        isNewStreakDay = true;
        streakExtended = true;
      } else {
        streak = 1;
        isNewStreakDay = true;
        streakExtended = true;
      }
    }

    await prisma.user.update({
      where: { id: userId },
      data: {
        lastActiveAt: now,
        activeStreak: streak,
        lastStreakAt: isNewStreakDay ? today : user.lastStreakAt ?? today,
      },
    });

    const summary = await this.buildSummary(userId, previousActive);
    const dailyPicks = await this.buildDailyPicks(userId);
    const savedCount = summary.savedCount;

    if (isNewStreakDay) {
      await this.retentionNotifications.notifyStreakMilestone(userId, streak);
      await this.retentionNotifications.notifyDailyPicks(
        userId,
        dailyPicks.profiles.length,
        dailyPicks.posts.length,
      );
    }

    if (hoursAway >= 24) {
      await this.retentionNotifications.notifyReturnSummary(userId, summary);
    }

    if (savedCount >= 3) {
      await this.retentionNotifications.notifySavedReminder(userId, savedCount);
    }

    if (summary.newOpportunities > 0) {
      await this.retentionNotifications.notifyNewOpportunities(userId, summary.newOpportunities);
    }

    const weekStart = new Date(today);
    weekStart.setDate(weekStart.getDate() - 7);
    const weeklyPulse = await this.buildWeeklyPulse(userId, weekStart);
    const weekKey = `week-${dateKey(today)}`;
    await this.retentionNotifications.notifyWeeklyPulse(
      userId,
      weeklyPulse.interactions,
      weekKey,
    );

    void this.growth.track(userId, GROWTH_EVENTS.session_check_in, {
      streak,
      isNewStreakDay,
      hoursAway: Math.round(hoursAway),
    });

    return {
      streak,
      streakExtended,
      isNewStreakDay,
      welcomeMessage: this.buildWelcomeMessage(hoursAway, streak, summary),
      hoursAway: Math.round(hoursAway),
    };
  }

  async getHome(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { lastActiveAt: true, activeStreak: true, lastStreakAt: true },
    });
    if (!user) throw new NotFoundException('User not found');

    const hoursAway = user.lastActiveAt
      ? (Date.now() - user.lastActiveAt.getTime()) / 3_600_000
      : 0;

    const since = user.lastActiveAt ?? new Date(Date.now() - 7 * 86_400_000);
    const summary = await this.buildSummary(userId, since);
    const dailyPicks = await this.buildDailyPicks(userId);
    const savedHighlights = await this.getSavedHighlights(userId, 4);
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - 7);
    const weeklyPulse = await this.buildWeeklyPulse(userId, weekStart);

    const checkIn = {
      streak: user.activeStreak,
      streakExtended: false,
      isNewStreakDay: false,
      welcomeMessage: this.buildWelcomeMessage(hoursAway, user.activeStreak, summary),
      hoursAway: Math.round(hoursAway),
    };

    const [progress, digest] = await Promise.all([
      this.growth.getProgress(userId),
      this.growth.getDigest(userId),
    ]);

    const suggestedActions = this.buildSuggestedActions(
      summary,
      dailyPicks,
      savedHighlights,
      progress,
    );

    return {
      checkIn,
      summary,
      dailyPicks,
      savedHighlights,
      suggestedActions,
      weeklyPulse,
      progress,
      digest,
    };
  }

  private buildWelcomeMessage(
    hoursAway: number,
    streak: number,
    summary: Awaited<ReturnType<RetentionService['buildSummary']>>,
  ) {
    if (hoursAway < 12) return null;
    if (hoursAway >= 72) {
      const activity =
        summary.newFollowers + summary.newLikes + summary.newComments + summary.newMatches;
      if (activity > 0) return `Bienvenido — ${activity} novedades desde tu última visita`;
      return 'Bienvenido. Hay creativos afines para descubrir hoy.';
    }
    if (hoursAway >= 24) {
      return streak > 1
        ? `${streak} días seguidos — tu selección de hoy está lista`
        : 'Tu selección de creativos afines te espera';
    }
    return null;
  }

  private buildSuggestedActions(
    summary: Awaited<ReturnType<RetentionService['buildSummary']>>,
    dailyPicks: Awaited<ReturnType<RetentionService['buildDailyPicks']>>,
    savedHighlights: Awaited<ReturnType<RetentionService['getSavedHighlights']>>,
    progress?: Awaited<ReturnType<GrowthService['getProgress']>>,
  ) {
    const actions: Array<{ id: string; label: string; reason: string; route: string }> = [];

    const nextSignal = progress?.signals.find((s) => !s.complete);
    if (nextSignal?.route) {
      actions.push({
        id: `progress-${nextSignal.id}`,
        label: nextSignal.label,
        reason: nextSignal.detail,
        route: nextSignal.route,
      });
    }

    if (dailyPicks.profiles.length > 0) {
      actions.push({
        id: 'daily-picks',
        label: 'Selección de hoy',
        reason: `${dailyPicks.profiles.length} creativos para ti`,
        route: '/(tabs)/discover',
      });
    }

    if (summary.unreadNotifications > 0) {
      actions.push({
        id: 'notifications',
        label: 'Ver actividad',
        reason: `${summary.unreadNotifications} sin leer`,
        route: '/(tabs)/notifications',
      });
    }

    if (savedHighlights.length > 0) {
      actions.push({
        id: 'saved',
        label: 'Tus guardados',
        reason: `${summary.savedCount} referencias`,
        route: '/library',
      });
    }

    if (summary.newOpportunities > 0) {
      actions.push({
        id: 'opportunities',
        label: 'Oportunidades',
        reason: `${summary.newOpportunities} nuevas`,
        route: '/opportunities',
      });
    }

    if (summary.newMatches > 0) {
      actions.push({
        id: 'matches',
        label: 'Tus matches',
        reason: `${summary.newMatches} nuevos`,
        route: '/(tabs)/connect',
      });
    }

    return actions.slice(0, 4);
  }

  private async buildSummary(userId: string, since?: Date | null) {
    const sinceDate = since ?? new Date(Date.now() - 24 * 86_400_000);

    const myProfile = await prisma.profile.findUnique({
      where: { userId },
      select: { id: true },
    });

    const [
      newFollowers,
      newLikes,
      newComments,
      newMatches,
      newOpportunities,
      unreadNotifications,
      savedCount,
    ] = await Promise.all([
      prisma.follow.count({
        where: { followingId: userId, createdAt: { gt: sinceDate } },
      }),
      myProfile
        ? prisma.postLike.count({
            where: {
              post: { authorId: userId },
              createdAt: { gt: sinceDate },
              userId: { not: userId },
            },
          })
        : Promise.resolve(0),
      myProfile
        ? prisma.postComment.count({
            where: {
              post: { authorId: userId },
              createdAt: { gt: sinceDate },
              authorId: { not: userId },
            },
          })
        : Promise.resolve(0),
      prisma.match.count({
        where: {
          OR: [{ userAId: userId }, { userBId: userId }],
          matchedAt: { gt: sinceDate },
          status: 'ACTIVE',
        },
      }),
      prisma.post.count({
        where: {
          type: { in: ['PROJECT', 'CALL'] },
          visibility: 'PUBLIC',
          publishedAt: { gt: sinceDate },
        },
      }),
      prisma.notification.count({ where: { userId, readAt: null } }),
      prisma.save.count({ where: { userId, postId: { not: null } } }),
    ]);

    return {
      newFollowers,
      newLikes,
      newComments,
      newMatches,
      newOpportunities,
      unreadNotifications,
      savedCount,
    };
  }

  private async buildDailyPicks(userId: string) {
    const key = dateKey();
    const seed = dailySeed(userId, key);

    const [profiles, postsRaw] = await Promise.all([
      this.recommendations.rankDiscoverProfiles(userId, 8),
      this.fetchPostsForPicks(userId, 12),
    ]);

    const shuffledProfiles = shuffleWithSeed(profiles, seed).slice(0, 3);
    const rankedPosts = await this.recommendations.rankFeedPosts(userId, postsRaw);
    const shuffledPosts = shuffleWithSeed(rankedPosts, seed + 1).slice(0, 3);

    return {
      dateKey: key,
      profiles: shuffledProfiles,
      posts: shuffledPosts.map(({ post, affinityScore, matchReasons }) =>
        this.mapFeedPost(post, userId, affinityScore, matchReasons),
      ),
    };
  }

  private async fetchPostsForPicks(userId: string, take: number) {
    const excludedUserIds = await this.blockEnforcement.getExcludedUserIds(userId);
    return prisma.post.findMany({
      where: {
        visibility: 'PUBLIC',
        publishedAt: { not: null },
        type: { notIn: ['PROJECT', 'CALL'] },
        ...(excludedUserIds.length ? { authorId: { notIn: excludedUserIds } } : {}),
        author: { status: 'ACTIVE' },
      },
      include: {
        author: { include: { profile: { include: { reputation: true } } } },
        mediaAsset: true,
        saves: { where: { userId }, select: { id: true } },
        likes: { where: { userId }, select: { id: true } },
        _count: { select: { likes: true, comments: true } },
      },
      orderBy: { publishedAt: 'desc' },
      take,
    });
  }

  private mapFeedPost(
    post: Awaited<ReturnType<RetentionService['fetchPostsForPicks']>>[number],
    userId: string,
    affinityScore?: number,
    matchReasons?: Array<{ key: string; label: string; strength: string }>,
  ) {
    return {
      id: post.id,
      authorId: post.authorId,
      author: post.author.profile
        ? toProfileSummary({ ...post.author.profile, reputation: post.author.profile.reputation })
        : null,
      type: post.type,
      title: post.title,
      body: post.body,
      mediaUrl: post.mediaAsset?.url ?? null,
      thumbnailUrl: post.mediaAsset?.thumbnailUrl ?? null,
      tags: post.tags,
      createdAt: post.createdAt.toISOString(),
      likeCount: post._count.likes,
      commentCount: post._count.comments,
      isLiked: post.likes.length > 0,
      isSaved: post.saves.length > 0,
      affinityScore,
      matchReasons,
    };
  }

  async getSavedHighlights(userId: string, limit = 4) {
    const saves = await prisma.save.findMany({
      where: { userId, postId: { not: null } },
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: {
        post: {
          include: {
            author: { include: { profile: { include: { reputation: true } } } },
            mediaAsset: true,
            saves: { where: { userId }, select: { id: true } },
            likes: { where: { userId }, select: { id: true } },
            _count: { select: { likes: true, comments: true } },
          },
        },
      },
    });

    return saves
      .filter((s) => s.post)
      .map((s) => this.mapFeedPost(s.post!, userId));
  }

  private async buildWeeklyPulse(userId: string, since: Date) {
    const [interactions, saves, collaborations] = await Promise.all([
      prisma.recommendationEvent.count({
        where: { userId, createdAt: { gte: since } },
      }),
      prisma.save.count({
        where: { userId, createdAt: { gte: since } },
      }),
      prisma.collaborationRequest.count({
        where: {
          OR: [{ fromUserId: userId }, { toUserId: userId }],
          createdAt: { gte: since },
        },
      }),
    ]);

    const postsViewed = await prisma.recommendationEvent.count({
      where: {
        userId,
        eventType: 'VIEW',
        createdAt: { gte: since },
      },
    });

    return {
      interactions,
      postsViewed,
      saves,
      collaborations,
    };
  }
}
