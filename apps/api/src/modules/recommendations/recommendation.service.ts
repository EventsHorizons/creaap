import { Injectable } from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';
import { ScoringService } from './scoring.service';
import { TasteProfileService } from './taste-profile.service';
import { BlockEnforcementService } from '../trust/block-enforcement.service';
import type { MatchReason, PostCandidate, ProfileCandidate } from './recommendation.types';
import { dnaSeedBoost, extractDnaSeeds } from './dna-seed.util';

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
  featuredPostId?: string | null;
  isPostLiked?: boolean;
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
        select: { disciplines: true, interests: true, creativeIntent: true },
      }),
      this.tasteProfile.getTasteProfile(userId),
      prisma.swipe.findMany({
        where: { actorId: userId, targetType: 'PROFILE' },
        select: { targetId: true },
      }),
    ]);

    const dnaSeeds = extractDnaSeeds(myProfile?.creativeIntent, 'discover');
    const swipedSet = new Set(swipedIds.map((s) => s.targetId));
    const poolSize = Math.max(limit * 4, 40);
    const excludedUserIds = await this.blockEnforcement.getExcludedUserIds(userId);

    const baseWhere = {
      userId: {
        not: userId,
        ...(excludedUserIds.length ? { notIn: excludedUserIds } : {}),
      },
      visibility: 'PUBLIC' as const,
      user: { status: 'ACTIVE' as const },
      ...(swipedSet.size ? { id: { notIn: [...swipedSet] } } : {}),
    };

    const [recentProfiles, seedProfiles] = await Promise.all([
      prisma.profile.findMany({
        where: baseWhere,
        include: { reputation: true },
        take: poolSize,
        orderBy: { updatedAt: 'desc' },
      }),
      dnaSeeds.length
        ? prisma.profile.findMany({
            where: {
              ...baseWhere,
              OR: [
                { disciplines: { hasSome: dnaSeeds.slice(0, 8) } },
                { interests: { hasSome: dnaSeeds.slice(0, 8) } },
              ],
            },
            include: { reputation: true },
            take: Math.min(24, poolSize),
            orderBy: { updatedAt: 'desc' },
          })
        : Promise.resolve([]),
    ]);

    const byProfileId = new Map<string, (typeof recentProfiles)[number]>();
    for (const p of [...seedProfiles, ...recentProfiles]) {
      byProfileId.set(p.id, p);
    }
    const profiles = [...byProfileId.values()];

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
      ...dnaSeeds,
    ];

    const ranked = this.scoring.rankProfiles(candidates, taste, viewerDisciplines);
    const byId = new Map(candidates.map((c) => [c.id, c]));

    const reranked = ranked
      .map((row) => {
        const c = byId.get(row.profileId);
        if (!c) return row;
        const boost = dnaSeedBoost(
          [...c.disciplines, ...c.interests, ...c.skills, ...c.goals],
          dnaSeeds,
        );
        if (!boost) return row;
        const reasons =
          boost >= 8
            ? [
                {
                  key: 'dna-seed',
                  label: 'Alineado con tu Creative DNA',
                  strength: 'secondary' as const,
                },
                ...row.reasons,
              ].slice(0, 3)
            : row.reasons;
        return {
          ...row,
          score: row.score + boost,
          affinityScore: Math.min(99, Math.round(row.score + boost)),
          reasons,
        };
      })
      .sort((a, b) => b.score - a.score);

    const slice = reranked.slice(0, limit);
    const profileIds = slice.map((r) => r.profileId);
    const userIds = profileIds
      .map((id) => byId.get(id)?.userId)
      .filter(Boolean) as string[];

    const [follows, savedProfileIds, featuredPosts] = await Promise.all([
      userIds.length
        ? prisma.follow.findMany({
            where: { followerId: userId, followingId: { in: userIds } },
            select: { followingId: true },
          })
        : Promise.resolve([]),
      this.getSavedProfileIdsForUser(userId, profileIds),
      userIds.length
        ? prisma.post.findMany({
            where: {
              authorId: { in: userIds },
              visibility: 'PUBLIC',
              publishedAt: { not: null },
            },
            orderBy: { publishedAt: 'desc' },
            select: { id: true, authorId: true },
          })
        : Promise.resolve([]),
    ]);

    const featuredByAuthor = new Map<string, string>();
    for (const post of featuredPosts) {
      if (!featuredByAuthor.has(post.authorId)) {
        featuredByAuthor.set(post.authorId, post.id);
      }
    }
    const featuredPostIds = [...featuredByAuthor.values()];
    const likedPostSet = new Set<string>();
    if (featuredPostIds.length) {
      const likes = await prisma.postLike.findMany({
        where: { userId, postId: { in: featuredPostIds } },
        select: { postId: true },
      });
      for (const like of likes) likedPostSet.add(like.postId);
    }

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
          featuredPostId: featuredByAuthor.get(profile.userId) ?? null,
          isPostLiked: featuredByAuthor.has(profile.userId)
            ? likedPostSet.has(featuredByAuthor.get(profile.userId)!)
            : false,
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
    const [taste, viewer] = await Promise.all([
      this.tasteProfile.getTasteProfile(userId),
      prisma.profile.findUnique({
        where: { userId },
        select: { creativeIntent: true },
      }),
    ]);
    const dnaSeeds = extractDnaSeeds(viewer?.creativeIntent, 'feed');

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
    const postById = new Map(posts.map((p) => [p.id, p]));

    const reranked = ranked
      .map((row) => {
        const post = postById.get(row.postId);
        if (!post) return row;
        const boost = dnaSeedBoost(
          [
            ...post.tags,
            ...(post.author.profile?.disciplines ?? []),
            ...(post.author.profile?.interests ?? []),
            ...(post.author.profile?.preferredFormats ?? []),
          ],
          dnaSeeds,
        );
        if (!boost) return row;
        const reasons =
          boost >= 8
            ? [
                {
                  key: 'dna-seed',
                  label: 'Relevante para tu Creative DNA',
                  strength: 'secondary' as const,
                },
                ...row.reasons,
              ].slice(0, 3)
            : row.reasons;
        return {
          ...row,
          score: row.score + boost,
          affinityScore: Math.min(99, Math.round(row.score + boost)),
          reasons,
        };
      })
      .sort((a, b) => b.score - a.score);

    return reranked.flatMap(({ postId, affinityScore, reasons, score }) => {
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
