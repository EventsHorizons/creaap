import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';

import { prisma } from '../../prisma/prisma.service';

import { CreatePostDto, UpdatePostDto } from './dto/feed.dto';

import { toProfileSummary } from '../../common/utils/profile.mapper';

import { RecommendationService } from '../recommendations/recommendation.service';
import { BlockEnforcementService } from '../trust/block-enforcement.service';



@Injectable()

export class FeedService {

  constructor(
    private recommendations: RecommendationService,
    private blockEnforcement: BlockEnforcementService,
  ) {}



  async getFeed(

    userId: string,

    cursor?: string,

    limit = 20,

    q?: string,

    discipline?: string,

  ) {

    const query = q?.trim();

    const activeDiscipline = discipline && discipline !== 'Todos' ? discipline : undefined;



    const andFilters: Record<string, unknown>[] = [];

    if (query) {

      andFilters.push({

        OR: [

          { title: { contains: query, mode: 'insensitive' } },

          { body: { contains: query, mode: 'insensitive' } },

          { tags: { has: query.toLowerCase() } },

          {

            author: {

              profile: {

                OR: [

                  { displayName: { contains: query, mode: 'insensitive' } },

                  { username: { contains: query, mode: 'insensitive' } },

                  { bio: { contains: query, mode: 'insensitive' } },

                ],

              },

            },

          },

        ],

      });

    }

    if (activeDiscipline) {

      andFilters.push({

        author: {

          profile: {

            disciplines: { has: activeDiscipline },

          },

        },

      });

    }

    const excludedUserIds = await this.blockEnforcement.getExcludedUserIds(userId);
    if (excludedUserIds.length) {
      andFilters.push({ authorId: { notIn: excludedUserIds } });
    }
    andFilters.push({ author: { status: 'ACTIVE' } });



    const posts = await prisma.post.findMany({

      where: {

        visibility: 'PUBLIC',

        publishedAt: { not: null },

        ...(cursor ? { id: { lt: cursor } } : {}),

        ...(andFilters.length > 0 ? { AND: andFilters } : {}),

      },

      include: {

        author: { include: { profile: { include: { reputation: true } } } },

        mediaAsset: true,

        saves: { where: { userId }, select: { id: true } },
        likes: { where: { userId }, select: { id: true } },
        _count: { select: { likes: true, comments: true } },
      },

      orderBy: { publishedAt: 'desc' },

      take: limit * 3,

    });



    const ranked = await this.recommendations.rankFeedPosts(userId, posts, activeDiscipline);

    const hasMore = ranked.length > limit;

    const slice = hasMore ? ranked.slice(0, limit) : ranked;



    return {

      data: slice.map(({ post, affinityScore, matchReasons }) => ({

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

      })),

      nextCursor: hasMore ? slice[slice.length - 1]?.post.id : null,

      hasMore,

    };

  }



  async createPost(userId: string, dto: CreatePostDto) {

    let mediaAssetId: string | undefined;

    if (dto.mediaUrl) {

      const asset = await prisma.mediaAsset.create({

        data: {

          ownerId: userId,

          type: dto.type === 'VIDEO' ? 'VIDEO' : dto.type === 'AUDIO' ? 'AUDIO' : 'IMAGE',

          url: dto.mediaUrl,

          status: 'READY',

        },

      });

      mediaAssetId = asset.id;

    }



    const post = await prisma.post.create({

      data: {

        authorId: userId,

        type: dto.type,

        title: dto.title,

        body: dto.body,

        tags: dto.tags ?? [],

        mediaAssetId,

        publishedAt: new Date(),

      },

      include: {

        author: { include: { profile: { include: { reputation: true } } } },

        mediaAsset: true,

      },

    });



    return {

      id: post.id,

      type: post.type,

      title: post.title,

      publishedAt: post.publishedAt?.toISOString(),

    };

  }



  async savePost(userId: string, postId: string) {

    const post = await prisma.post.findUnique({ where: { id: postId } });

    if (!post) throw new NotFoundException('Post not found');



    await prisma.save.upsert({

      where: { userId_postId: { userId, postId } },

      create: { userId, postId },

      update: {},

    });



    await prisma.recommendationEvent.create({

      data: {

        userId,

        eventType: 'SAVE',

        entityType: 'POST',

        entityId: postId,

        metadata: {

          tags: post.tags,

          formats: [post.type],

        },

      },

    });



    this.recommendations.invalidateTaste(userId);



    return { saved: true };

  }



  async unsavePost(userId: string, postId: string) {

    await prisma.save.deleteMany({ where: { userId, postId } });

    return { saved: false };

  }

  async getSavedPosts(userId: string, limit = 20) {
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

    const posts = saves.map((s) => s.post).filter(Boolean);
    const ranked = await this.recommendations.rankFeedPosts(userId, posts as NonNullable<(typeof posts)[number]>[]);

    const rankedById = new Map(ranked.map((r) => [r.post.id, r]));

    return {
      data: saves
        .filter((s) => s.post)
        .map((s) => {
          const post = s.post!;
          const rank = rankedById.get(post.id);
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
            savedAt: s.createdAt.toISOString(),
            likeCount: post._count.likes,
            commentCount: post._count.comments,
            isLiked: post.likes.length > 0,
            isSaved: true,
            affinityScore: rank?.affinityScore,
            matchReasons: rank?.matchReasons,
          };
        }),
    };
  }

  async updatePost(userId: string, postId: string, dto: UpdatePostDto) {
    const post = await prisma.post.findUnique({ where: { id: postId } });
    if (!post) throw new NotFoundException('Post not found');
    if (post.authorId !== userId) throw new ForbiddenException();

    const updated = await prisma.post.update({
      where: { id: postId },
      data: {
        ...(dto.title !== undefined ? { title: dto.title || null } : {}),
        ...(dto.body !== undefined ? { body: dto.body || null } : {}),
        ...(dto.tags !== undefined ? { tags: dto.tags } : {}),
      },
    });

    return {
      id: updated.id,
      title: updated.title,
      body: updated.body,
      tags: updated.tags,
    };
  }

  async deletePost(userId: string, postId: string) {
    const post = await prisma.post.findUnique({ where: { id: postId } });
    if (!post) throw new NotFoundException('Post not found');
    if (post.authorId !== userId) throw new ForbiddenException();

    await prisma.post.delete({ where: { id: postId } });
    return { deleted: true };
  }

}

