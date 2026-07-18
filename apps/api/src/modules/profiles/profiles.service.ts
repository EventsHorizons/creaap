import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';
import { UpdateProfileDto, OnboardingDto } from './dto/profile.dto';
import { CreatePortfolioItemDto } from './dto/portfolio.dto';
import { toProfileSummary, type ProfileWithReputation } from '../../common/utils/profile.mapper';
import { TrustService } from '../trust/trust.service';

function mapPortfolioItems(
  items: Array<{
    id: string;
    title: string | null;
    description: string | null;
    tags: string[];
    visibility?: string;
    mediaAsset: { url: string; type: string; thumbnailUrl: string | null } | null;
  }>,
) {
  return items.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    tags: item.tags,
    visibility: item.visibility ?? 'PUBLIC',
    mediaUrl: item.mediaAsset?.url ?? null,
    mediaType: item.mediaAsset?.type ?? null,
    thumbnailUrl: item.mediaAsset?.thumbnailUrl ?? null,
  }));
}

async function buildProfileDetail(
  profile: ProfileWithReputation & {
    portfolioItems: Parameters<typeof mapPortfolioItems>[0];
  },
  emailVerifiedAt?: Date | null,
) {
  const userId = profile.userId;
  const profileId = profile.id;

  const [followers, following, postsCount, collaborations, savedCount, posts] = await Promise.all([
    prisma.follow.count({ where: { followingId: userId } }),
    prisma.follow.count({ where: { followerId: userId } }),
    prisma.post.count({
      where: { authorId: userId, visibility: 'PUBLIC', publishedAt: { not: null } },
    }),
    prisma.match.count({
      where: {
        status: 'ACTIVE',
        OR: [{ userAId: userId }, { userBId: userId }],
      },
    }),
    prisma.collectionItem.count({
      where: { collection: { ownerId: userId } },
    }),
    prisma.post.findMany({
      where: { authorId: userId, visibility: 'PUBLIC', publishedAt: { not: null } },
      include: { mediaAsset: true },
      orderBy: { publishedAt: 'desc' },
      take: 36,
    }),
  ]);

  const openToCollaborate =
    profile.goals.some((g) => g.toLowerCase().includes('colabor')) ||
    profile.interests.some((i) => i.toLowerCase().includes('colabor'));

  return {
    ...toProfileSummary(profile, { emailVerified: Boolean(emailVerifiedAt) }),
    interests: profile.interests,
    goals: profile.goals,
    preferredFormats: profile.preferredFormats,
    portfolioItems: mapPortfolioItems(profile.portfolioItems),
    openToCollaborate,
    stats: {
      followers,
      following,
      saved: savedCount,
      collaborations,
      posts: postsCount,
      reputation: Math.round(profile.reputation?.score ?? 0),
    },
    posts: posts.map((post) => ({
      id: post.id,
      type: post.type,
      title: post.title,
      body: post.body,
      mediaUrl: post.mediaAsset?.url ?? null,
      thumbnailUrl: post.mediaAsset?.thumbnailUrl ?? null,
      tags: post.tags,
      createdAt: post.createdAt.toISOString(),
    })),
  };
}

@Injectable()
export class ProfilesService {
  constructor(private trust: TrustService) {}

  async getMe(userId: string) {
    const [profile, owner] = await Promise.all([
      prisma.profile.findUnique({
        where: { userId },
        include: {
          reputation: true,
          portfolioItems: {
            orderBy: { sortOrder: 'asc' },
            include: { mediaAsset: true },
          },
        },
      }),
      prisma.user.findUnique({
        where: { id: userId },
        select: { emailVerifiedAt: true },
      }),
    ]);
    if (!profile) throw new NotFoundException('Profile not found');
    return buildProfileDetail(profile, owner?.emailVerifiedAt);
  }

  async getByUsername(username: string, viewerId?: string) {
    const profile = await prisma.profile.findUnique({
      where: { username },
      include: {
        reputation: true,
        portfolioItems: {
          where: { visibility: 'PUBLIC' },
          orderBy: { sortOrder: 'asc' },
          include: { mediaAsset: true },
        },
        badges: { include: { badge: true } },
      },
    });
    if (!profile) throw new NotFoundException('Profile not found');

    const owner = await prisma.user.findUnique({
      where: { id: profile.userId },
      select: { status: true, emailVerifiedAt: true },
    });
    if (!owner || owner.status !== 'ACTIVE') {
      throw new NotFoundException('Profile not found');
    }

    if (viewerId && viewerId !== profile.userId) {
      try {
        await this.trust.assertCanInteract(viewerId, profile.userId);
      } catch {
        throw new NotFoundException('Profile not found');
      }
    }

    if (profile.visibility === 'PRIVATE' && profile.userId !== viewerId) {
      throw new ForbiddenException('Profile is private');
    }
    const detail = await buildProfileDetail(profile, owner.emailVerifiedAt);
    let isFollowing = false;
    let isSaved = false;
    if (viewerId && viewerId !== profile.userId) {
      const [follow, savedItem] = await Promise.all([
        prisma.follow.findUnique({
          where: {
            followerId_followingId: { followerId: viewerId, followingId: profile.userId },
          },
        }),
        prisma.collectionItem.findFirst({
          where: {
            profileId: profile.id,
            collection: { ownerId: viewerId },
          },
          select: { id: true },
        }),
      ]);
      isFollowing = !!follow;
      isSaved = !!savedItem;
    }
    return {
      ...detail,
      isFollowing,
      isSaved,
      badges: profile.badges.map((b) => b.badge),
    };
  }

  async update(userId: string, dto: UpdateProfileDto) {
    const profile = await prisma.profile.update({
      where: { userId },
      data: dto,
      include: { reputation: true },
    });
    return toProfileSummary(profile);
  }

  async completeOnboarding(userId: string, dto: OnboardingDto) {
    await prisma.profile.update({
      where: { userId },
      data: {
        disciplines: dto.disciplines,
        interests: dto.interests,
        goals: dto.goals,
        preferredFormats: dto.preferredFormats,
        ...(dto.displayName && { displayName: dto.displayName }),
        ...(dto.username && { username: dto.username }),
        ...(dto.bio !== undefined && { bio: dto.bio }),
        ...(dto.location !== undefined && { location: dto.location }),
        ...(dto.avatarUrl && { avatarUrl: dto.avatarUrl }),
      },
    });
    await prisma.user.update({
      where: { id: userId },
      data: { onboardingCompleted: true },
    });
    return this.getMe(userId);
  }

  async addPortfolioItem(userId: string, dto: CreatePortfolioItemDto) {
    const profile = await prisma.profile.findUnique({ where: { userId } });
    if (!profile) throw new NotFoundException('Profile not found');

    let mediaAssetId = dto.mediaAssetId;
    if (mediaAssetId) {
      const existing = await prisma.mediaAsset.findFirst({
        where: { id: mediaAssetId, ownerId: userId },
      });
      if (!existing) throw new NotFoundException('Media asset not found');
    } else if (dto.mediaUrl) {
      const asset = await prisma.mediaAsset.create({
        data: {
          ownerId: userId,
          type: 'IMAGE',
          url: dto.mediaUrl,
          status: 'READY',
        },
      });
      mediaAssetId = asset.id;
    }

    const sortOrder = await prisma.portfolioItem.count({ where: { profileId: profile.id } });
    const item = await prisma.portfolioItem.create({
      data: {
        profileId: profile.id,
        mediaAssetId,
        title: dto.title,
        description: dto.description,
        tags: dto.tags ?? [],
        visibility: dto.visibility ?? 'PUBLIC',
        sortOrder,
      },
      include: { mediaAsset: true },
    });

    return {
      id: item.id,
      title: item.title,
      description: item.description,
      tags: item.tags,
      mediaUrl: item.mediaAsset?.url ?? null,
      mediaType: item.mediaAsset?.type ?? null,
      thumbnailUrl: item.mediaAsset?.thumbnailUrl ?? null,
      visibility: item.visibility,
    };
  }

  async removePortfolioItem(userId: string, itemId: string) {
    const profile = await prisma.profile.findUnique({ where: { userId } });
    if (!profile) throw new NotFoundException('Profile not found');

    const item = await prisma.portfolioItem.findFirst({
      where: { id: itemId, profileId: profile.id },
    });
    if (!item) throw new NotFoundException('Portfolio item not found');

    await prisma.portfolioItem.delete({ where: { id: item.id } });
    return { ok: true };
  }

  async getFeaturedPublic(limit = 8) {
    const profiles = await prisma.profile.findMany({
      where: {
        visibility: 'PUBLIC',
        user: { status: 'ACTIVE', role: { not: 'ADMIN' } },
      },
      include: { reputation: true },
      orderBy: { createdAt: 'desc' },
      take: limit * 2,
    });

    return profiles
      .sort((a, b) => (b.reputation?.score ?? 0) - (a.reputation?.score ?? 0))
      .slice(0, limit)
      .map((p) => toProfileSummary({ ...p, reputation: p.reputation }));
  }
}
