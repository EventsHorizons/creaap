import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';

import { prisma } from '../../prisma/prisma.service';

import { CreatePostDto, UpdatePostDto } from './dto/feed.dto';

import { toProfileSummary } from '../../common/utils/profile.mapper';

import { RecommendationService } from '../recommendations/recommendation.service';
import { BlockEnforcementService } from '../trust/block-enforcement.service';
import { feedPostInclude } from '../../common/prisma/includes';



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

    const cursorFilter = await this.buildFeedCursorFilter(cursor);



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

        ...cursorFilter,

        ...(andFilters.length > 0 ? { AND: andFilters } : {}),

      },

      include: feedPostInclude(userId),

      orderBy: [{ publishedAt: 'desc' }, { id: 'desc' }],

      take: limit * 2,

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

      nextCursor: hasMore && slice.length > 0
        ? `${slice[slice.length - 1]!.post.publishedAt!.toISOString()}|${slice[slice.length - 1]!.post.id}`
        : null,

      hasMore,

    };

  }



  async createPost(userId: string, dto: CreatePostDto) {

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

        visibility: dto.visibility ?? 'PUBLIC',

        publishedAt: dto.visibility === 'PRIVATE' ? null : new Date(),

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

  async getPostById(userId: string, postId: string) {
    const excludedUserIds = await this.blockEnforcement.getExcludedUserIds(userId);
    const post = await prisma.post.findFirst({
      where: {
        id: postId,
        visibility: 'PUBLIC',
        publishedAt: { not: null },
        ...(excludedUserIds.length ? { authorId: { notIn: excludedUserIds } } : {}),
      },
      include: {
        author: feedPostInclude(userId).author,
        mediaAsset: feedPostInclude(userId).mediaAsset,
        saves: feedPostInclude(userId).saves,
        likes: feedPostInclude(userId).likes,
        _count: feedPostInclude(userId)._count,
      },
    });
    if (!post) throw new NotFoundException('Post not found');

    const ranked = await this.recommendations.rankFeedPosts(userId, [post]);
    const { post: rankedPost, affinityScore, matchReasons } = ranked[0] ?? {
      post,
      affinityScore: undefined,
      matchReasons: undefined,
    };

    return {
      id: rankedPost.id,
      authorId: rankedPost.authorId,
      author: rankedPost.author.profile
        ? toProfileSummary({
            ...rankedPost.author.profile,
            reputation: rankedPost.author.profile.reputation,
          })
        : null,
      type: rankedPost.type,
      title: rankedPost.title,
      body: rankedPost.body,
      mediaUrl: rankedPost.mediaAsset?.url ?? null,
      thumbnailUrl: rankedPost.mediaAsset?.thumbnailUrl ?? null,
      tags: rankedPost.tags,
      createdAt: rankedPost.createdAt.toISOString(),
      likeCount: rankedPost._count.likes,
      commentCount: rankedPost._count.comments,
      isLiked: rankedPost.likes.length > 0,
      isSaved: rankedPost.saves.length > 0,
      affinityScore,
      matchReasons,
    };
  }

  async getSavedPosts(userId: string, limit = 20) {
    const saves = await prisma.save.findMany({
      where: { userId, postId: { not: null } },
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: {
        post: {
          include: {
            author: feedPostInclude(userId).author,
            mediaAsset: feedPostInclude(userId).mediaAsset,
            saves: feedPostInclude(userId).saves,
            likes: feedPostInclude(userId).likes,
            _count: feedPostInclude(userId)._count,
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

  private async buildFeedCursorFilter(cursor?: string): Promise<Record<string, unknown>> {
    if (!cursor) return {};

    if (cursor.includes('|')) {
      const [iso, id] = cursor.split('|');
      const publishedAt = new Date(iso);
      if (Number.isNaN(publishedAt.getTime()) || !id) return {};
      return {
        OR: [
          { publishedAt: { lt: publishedAt } },
          { AND: [{ publishedAt }, { id: { lt: id } }] },
        ],
      };
    }

    const row = await prisma.post.findUnique({
      where: { id: cursor },
      select: { publishedAt: true },
    });
    if (!row?.publishedAt) return {};
    return { publishedAt: { lt: row.publishedAt } };
  }

}

