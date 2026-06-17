import { Injectable } from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';
import { ScoringService } from './scoring.service';
import { TasteProfileService } from './taste-profile.service';
import { BlockEnforcementService } from '../trust/block-enforcement.service';
import type { MatchReason, PostCandidate, ProfileCandidate } from './recommendation.types';

export interface RankedDiscoverCard {
  id: string;
  profileId: string;
  userId: string;
  username: string;
  displayName: string;
  bio: string | null;
  location: string | null;
  disciplines: string[];
  tags: string[];
  introVideoUrl: string | null;
  avatarUrl: string | null;
  coverUrl: string | null;
  affinityScore: number;
  matchReasons: MatchReason[];
  isFollowing?: boolean;
  isSaved?: boolean;
}

@Injectable()
export class RecommendationService {
  constructor(
    private tasteProfile: TasteProfileService,
    private scoring: ScoringService,
    private blockEnforcement: BlockEnforcementService,
  ) {}

  async rankDiscoverProfiles(userId: string, limit: number): Promise<RankedDiscoverCard[]> {
    const [myProfile, taste, swipedIds] = await Promise.all([
      prisma.profile.findUnique({
        where: { userId },
        select: { disciplines: true, interests: true },
      }),
      this.tasteProfile.getTasteProfile(userId),
      prisma.swipe.findMany({
        where: { actorId: userId, targetType: 'PROFILE' },
        select: { targetId: true },
      }),
    ]);

    const swipedSet = new Set(swipedIds.map((s) => s.targetId));
    const poolSize = Math.max(limit * 4, 40);
    const excludedUserIds = await this.blockEnforcement.getExcludedUserIds(userId);

    const profiles = await prisma.profile.findMany({
      where: {
        userId: {
          not: userId,
          ...(excludedUserIds.length ? { notIn: excludedUserIds } : {}),
        },
        visibility: 'PUBLIC',
        user: { status: 'ACTIVE' },
        ...(swipedSet.size ? { id: { notIn: [...swipedSet] } } : {}),
      },
      include: { reputation: true },
      take: poolSize,
      orderBy: { updatedAt: 'desc' },
    });

    const candidates: ProfileCandidate[] = profiles.map((p) => ({
      id: p.id,
      userId: p.userId,
      username: p.username,
      displayName: p.displayName,
      bio: p.bio,
      location: p.location,
      disciplines: p.disciplines,
      interests: p.interests,
      goals: p.goals,
      preferredFormats: p.preferredFormats,
      skills: p.skills,
      introVideoUrl: p.introVideoUrl,
      avatarUrl: p.avatarUrl,
      coverUrl: p.coverUrl,
      reputationScore: p.reputation?.score ?? 0,
    }));

    const viewerDisciplines = [
      ...(myProfile?.disciplines ?? []),
      ...(myProfile?.interests ?? []),
    ];

    const ranked = this.scoring.rankProfiles(candidates, taste, viewerDisciplines);
    const byId = new Map(candidates.map((c) => [c.id, c]));
    const slice = ranked.slice(0, limit);
    const profileIds = slice.map((r) => r.profileId);
    const userIds = profileIds
      .map((id) => byId.get(id)?.userId)
      .filter(Boolean) as string[];

    const [follows, savedProfileIds] = await Promise.all([
      userIds.length
        ? prisma.follow.findMany({
            where: { followerId: userId, followingId: { in: userIds } },
            select: { followingId: true },
          })
        : Promise.resolve([]),
      this.getSavedProfileIdsForUser(userId, profileIds),
    ]);

    const followingUserIds = new Set(follows.map((f) => f.followingId));

    return slice.flatMap(({ profileId, affinityScore, reasons }) => {
      const profile = byId.get(profileId);
      if (!profile) return [];
      return [
        {
          id: profile.id,
          profileId: profile.id,
          userId: profile.userId,
          username: profile.username,
          displayName: profile.displayName,
          bio: profile.bio,
          location: profile.location,
          disciplines: profile.disciplines,
          tags: [...profile.disciplines, ...profile.interests, ...profile.skills].slice(0, 5),
          introVideoUrl: profile.introVideoUrl,
          avatarUrl: profile.avatarUrl,
          coverUrl: profile.coverUrl,
          affinityScore,
          matchReasons: reasons,
          isFollowing: followingUserIds.has(profile.userId),
          isSaved: savedProfileIds.has(profileId),
        },
      ];
    });
  }

  async rankFeedPosts<T extends {
    id: string;
    type: string;
    tags: string[];
    publishedAt: Date | null;
    author: {
      profile: {
        disciplines: string[];
        interests: string[];
        preferredFormats: string[];
        reputation: { score: number } | null;
      } | null;
    };
  }>(userId: string, posts: T[], activeDiscipline?: string) {
    const taste = await this.tasteProfile.getTasteProfile(userId);

    const candidates: PostCandidate[] = posts.map((post) => ({
      id: post.id,
      type: post.type,
      tags: post.tags,
      publishedAt: post.publishedAt,
      authorDisciplines: post.author.profile?.disciplines ?? [],
      authorInterests: post.author.profile?.interests ?? [],
      authorPreferredFormats: post.author.profile?.preferredFormats ?? [],
      reputationScore: post.author.profile?.reputation?.score ?? 0,
    }));

    const ranked = this.scoring.rankPosts(candidates, taste, activeDiscipline);
    const scoreById = new Map(ranked.map((r) => [r.postId, r]));
    const postById = new Map(posts.map((p) => [p.id, p]));

    return ranked.flatMap(({ postId, affinityScore, reasons, score }) => {
      const post = postById.get(postId);
      if (!post) return [];
      return [{ post, affinityScore, matchReasons: reasons, sortScore: score }];
    });
  }

  async trackProfileView(userId: string, profileId: string, dwellMs: number) {
    if (dwellMs < 800) return { tracked: false };

    const profile = await prisma.profile.findUnique({
      where: { id: profileId },
      select: {
        disciplines: true,
        interests: true,
        goals: true,
        preferredFormats: true,
        skills: true,
      },
    });
    if (!profile) return { tracked: false };

    await prisma.recommendationEvent.create({
      data: {
        userId,
        eventType: 'VIEW',
        entityType: 'PROFILE',
        entityId: profileId,
        metadata: {
          dwellMs,
          tags: [...profile.disciplines, ...profile.interests, ...profile.skills],
          disciplines: profile.disciplines,
          formats: profile.preferredFormats,
        },
      },
    });

    this.tasteProfile.invalidate(userId);
    return { tracked: true };
  }

  async trackProfileSave(userId: string, profileId: string) {
    const profile = await prisma.profile.findUnique({
      where: { id: profileId },
      select: {
        disciplines: true,
        interests: true,
        goals: true,
        preferredFormats: true,
        skills: true,
      },
    });
    if (!profile) return;

    await prisma.recommendationEvent.create({
      data: {
        userId,
        eventType: 'SAVE',
        entityType: 'PROFILE',
        entityId: profileId,
        metadata: {
          tags: [
            ...profile.disciplines,
            ...profile.interests,
            ...profile.skills,
            ...profile.preferredFormats,
          ],
          disciplines: profile.disciplines,
          formats: profile.preferredFormats,
        },
      },
    });

    this.tasteProfile.invalidate(userId);
  }

  async trackFollow(userId: string, profileId: string) {
    const profile = await prisma.profile.findUnique({
      where: { id: profileId },
      select: {
        disciplines: true,
        interests: true,
        goals: true,
        preferredFormats: true,
        skills: true,
      },
    });
    if (!profile) return;

    await prisma.recommendationEvent.create({
      data: {
        userId,
        eventType: 'FOLLOW',
        entityType: 'PROFILE',
        entityId: profileId,
        metadata: this.buildProfileEventMetadata(profile),
      },
    });
    this.tasteProfile.invalidate(userId);
  }

  async trackPostLike(
    userId: string,
    post: {
      id: string;
      type: string;
      tags: string[];
      author: { profile: { disciplines: string[]; interests: string[] } | null };
    },
  ) {
    await prisma.recommendationEvent.create({
      data: {
        userId,
        eventType: 'POST_LIKE',
        entityType: 'POST',
        entityId: post.id,
        metadata: {
          tags: [
            ...post.tags,
            ...(post.author.profile?.disciplines ?? []),
            ...(post.author.profile?.interests ?? []),
          ],
          formats: [post.type],
        },
      },
    });
    this.tasteProfile.invalidate(userId);
  }

  async trackCollaboration(userId: string, profileId: string) {
    const profile = await prisma.profile.findUnique({
      where: { id: profileId },
      select: {
        disciplines: true,
        interests: true,
        goals: true,
        preferredFormats: true,
        skills: true,
      },
    });
    if (!profile) return;

    await prisma.recommendationEvent.create({
      data: {
        userId,
        eventType: 'COLLABORATE',
        entityType: 'PROFILE',
        entityId: profileId,
        metadata: this.buildProfileEventMetadata(profile),
      },
    });
    this.tasteProfile.invalidate(userId);
  }

  private async getSavedProfileIdsForUser(userId: string, profileIds: string[]): Promise<Set<string>> {
    if (!profileIds.length) return new Set();

    const items = await prisma.collectionItem.findMany({
      where: {
        profileId: { in: profileIds },
        collection: { ownerId: userId },
      },
      select: { profileId: true },
    });

    return new Set(items.map((i) => i.profileId).filter(Boolean) as string[]);
  }

  buildProfileEventMetadata(profile: {
    disciplines: string[];
    interests: string[];
    goals: string[];
    preferredFormats: string[];
    skills: string[];
  }) {
    return {
      tags: [
        ...profile.disciplines,
        ...profile.interests,
        ...profile.skills,
        ...profile.goals,
      ],
      disciplines: profile.disciplines,
      formats: profile.preferredFormats,
    };
  }

  invalidateTaste(userId: string) {
    this.tasteProfile.invalidate(userId);
  }
}
