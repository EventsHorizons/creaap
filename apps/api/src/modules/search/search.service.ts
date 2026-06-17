import { Injectable } from '@nestjs/common';
import { ReputationTier } from '@prisma/client';
import { prisma } from '../../prisma/prisma.service';
import { toProfileSummary } from '../../common/utils/profile.mapper';
import { SearchQueryDto } from './dto/search.dto';
import { TasteProfileService } from '../recommendations/taste-profile.service';
import { ScoringService } from '../recommendations/scoring.service';
import { BlockEnforcementService } from '../trust/block-enforcement.service';
import type { ProfileCandidate } from '../recommendations/recommendation.types';

const SUGGESTIONS = [
  'Ilustración',
  'Fotografía',
  'Animación',
  'colaborar',
  'proyecto',
  'Madrid',
  'video',
  'diseño editorial',
  'motion design',
  'branding',
  'experimental',
  'colaboración',
];

function normalizeArray(value?: string | string[]) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

@Injectable()
export class SearchService {
  constructor(
    private tasteProfile: TasteProfileService,
    private scoring: ScoringService,
    private blockEnforcement: BlockEnforcementService,
  ) {}

  async search(dto: SearchQueryDto, viewerId: string) {
    const q = dto.q?.trim() ?? '';
    const queryFilter = this.textFilter(q);
    const disciplines = normalizeArray(dto.disciplines);
    const excludedIds = await this.blockEnforcement.getExcludedUserIds(viewerId);
    const sortByAffinity = dto.sortBy === 'affinity';

    const profileWhere = {
      visibility: 'PUBLIC' as const,
      userId: {
        not: viewerId,
        ...(excludedIds.length ? { notIn: excludedIds } : {}),
      },
      user: { status: 'ACTIVE' as const },
      ...(dto.location ? { location: { contains: dto.location, mode: 'insensitive' as const } } : {}),
      ...(disciplines.length ? { disciplines: { hasSome: disciplines } } : {}),
      ...(dto.format ? { preferredFormats: { has: dto.format } } : {}),
      ...(dto.style
        ? {
            OR: [
              { interests: { has: dto.style } },
              { skills: { has: dto.style } },
            ],
          }
        : {}),
      ...(dto.experienceTier
        ? { reputation: { tier: dto.experienceTier as ReputationTier } }
        : {}),
      ...(queryFilter ? queryFilter : {}),
    };

    const profileOrder = q || disciplines.length || dto.location || dto.style
      ? { updatedAt: 'desc' as const }
      : { reputation: { score: 'desc' as const } };

    const profiles = await prisma.profile.findMany({
      where: profileWhere,
      include: { reputation: true },
      take: 24,
      orderBy: profileOrder,
    });

    let peopleSummaries = profiles.map((p) => toProfileSummary(p));

    if (sortByAffinity && profiles.length > 1) {
      peopleSummaries = await this.rankPeopleByAffinity(viewerId, profiles, peopleSummaries);
    }

    const works = q || disciplines.length
      ? await prisma.portfolioItem.findMany({
          where: {
            visibility: 'PUBLIC',
            profile: {
              visibility: 'PUBLIC',
              userId: {
                not: viewerId,
                ...(excludedIds.length ? { notIn: excludedIds } : {}),
              },
            },
            ...(q
              ? {
                  OR: [
                    { title: { contains: q, mode: 'insensitive' } },
                    { description: { contains: q, mode: 'insensitive' } },
                    { tags: { has: q.toLowerCase() } },
                  ],
                }
              : {}),
            ...(disciplines.length
              ? { profile: { disciplines: { hasSome: disciplines } } }
              : {}),
          },
          include: {
            profile: { include: { reputation: true } },
            mediaAsset: true,
          },
          take: 12,
          orderBy: { createdAt: 'desc' },
        })
      : [];

    const postTypes = this.resolvePostTypes(dto.contentType);
    const postsRaw = await prisma.post.findMany({
      where: {
        visibility: 'PUBLIC',
        publishedAt: { not: null },
        authorId: {
          not: viewerId,
          ...(excludedIds.length ? { notIn: excludedIds } : {}),
        },
        author: { status: 'ACTIVE' },
        ...(postTypes ? { type: { in: postTypes } } : {}),
        ...(q
          ? {
              OR: [
                { title: { contains: q, mode: 'insensitive' } },
                { body: { contains: q, mode: 'insensitive' } },
                { tags: { has: q.toLowerCase() } },
              ],
            }
          : {}),
        ...(disciplines.length
          ? { author: { profile: { disciplines: { hasSome: disciplines } } } }
          : {}),
      },
      include: {
        author: { include: { profile: { include: { reputation: true } } } },
        mediaAsset: true,
      },
      take: 16,
      orderBy: { publishedAt: 'desc' },
    });

    let postsMapped = postsRaw
      .filter((p) => p.author.profile)
      .map((p) => ({
        id: p.id,
        authorId: p.authorId,
        author: toProfileSummary({
          ...p.author.profile!,
          reputation: p.author.profile!.reputation,
        }),
        type: p.type,
        title: p.title,
        body: p.body,
        mediaUrl: p.mediaAsset?.url ?? null,
        thumbnailUrl: p.mediaAsset?.thumbnailUrl ?? null,
        tags: p.tags,
        createdAt: p.createdAt.toISOString(),
        likeCount: 0,
        isLiked: false,
        isSaved: false,
        affinityScore: undefined as number | undefined,
      }));

    if (sortByAffinity && postsMapped.length > 1) {
      postsMapped = await this.rankPostsByAffinity(viewerId, postsRaw, postsMapped);
    }

    const collections = q
      ? await prisma.collection.findMany({
          where: {
            isPublic: true,
            title: { contains: q, mode: 'insensitive' },
          },
          include: { items: { take: 3 } },
          take: 8,
          orderBy: { updatedAt: 'desc' },
        })
      : [];

    const opportunities = await prisma.post.findMany({
      where: {
        visibility: 'PUBLIC',
        publishedAt: { not: null },
        type: { in: ['PROJECT', 'CALL'] },
        authorId: {
          not: viewerId,
          ...(excludedIds.length ? { notIn: excludedIds } : {}),
        },
        ...(q
          ? {
              OR: [
                { title: { contains: q, mode: 'insensitive' } },
                { body: { contains: q, mode: 'insensitive' } },
                { tags: { has: q.toLowerCase() } },
              ],
            }
          : {}),
      },
      include: {
        author: { include: { profile: { include: { reputation: true } } } },
      },
      take: 8,
      orderBy: { publishedAt: 'desc' },
    });

    const suggestions = this.buildSuggestions(q, disciplines, dto.style);

    const tagSet = new Set<string>();
    works.forEach((w) => w.tags.forEach((t) => tagSet.add(t)));
    postsRaw.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));

    return {
      people: peopleSummaries,
      works: works.map((w) => ({
        id: w.id,
        title: w.title,
        description: w.description,
        tags: w.tags,
        mediaUrl: w.mediaAsset?.url ?? null,
        thumbnailUrl: w.mediaAsset?.thumbnailUrl ?? null,
        mediaType: w.mediaAsset?.type ?? null,
        profile: toProfileSummary({
          ...w.profile,
          reputation: w.profile.reputation,
        }),
      })),
      posts: postsMapped,
      collections: collections.map((c) => ({
        id: c.id,
        title: c.title,
        type: c.type,
        itemCount: c.items.length,
        coverUrls: c.items.map((i) => i.mediaUrl).filter(Boolean) as string[],
        isPublic: c.isPublic,
      })),
      opportunities: opportunities.map((p) => ({
        id: p.id,
        type: p.type,
        title: p.title,
        body: p.body,
        tags: p.tags,
        publishedAt: p.publishedAt?.toISOString() ?? null,
        author: p.author.profile
          ? toProfileSummary({
              ...p.author.profile,
              reputation: p.author.profile.reputation,
            })
          : null,
      })),
      suggestions,
      tags: Array.from(tagSet).slice(0, 16),
    };
  }

  async autocomplete(q: string, viewerId: string) {
    const trimmed = q.trim();
    if (trimmed.length < 2) {
      return { queries: [], people: [], tags: [] };
    }

    const excludedIds = await this.blockEnforcement.getExcludedUserIds(viewerId);

    const [people, tagRows] = await Promise.all([
      prisma.profile.findMany({
        where: {
          visibility: 'PUBLIC',
          userId: { not: viewerId, ...(excludedIds.length ? { notIn: excludedIds } : {}) },
          user: { status: 'ACTIVE' },
          OR: [
            { username: { contains: trimmed, mode: 'insensitive' } },
            { displayName: { contains: trimmed, mode: 'insensitive' } },
          ],
        },
        include: { reputation: true },
        take: 5,
        orderBy: { updatedAt: 'desc' },
      }),
      prisma.post.findMany({
        where: {
          visibility: 'PUBLIC',
          tags: { hasSome: [trimmed.toLowerCase()] },
        },
        select: { tags: true },
        take: 20,
      }),
    ]);

    const tagSet = new Set<string>();
    tagRows.forEach((row) =>
      row.tags.forEach((t) => {
        if (t.toLowerCase().includes(trimmed.toLowerCase())) tagSet.add(t);
      }),
    );
    SUGGESTIONS.filter((s) => s.toLowerCase().includes(trimmed.toLowerCase())).forEach((s) =>
      tagSet.add(s),
    );

    const queries = SUGGESTIONS.filter((s) =>
      s.toLowerCase().startsWith(trimmed.toLowerCase()),
    ).slice(0, 4);

    return {
      queries,
      people: people.map((p) => toProfileSummary(p)),
      tags: Array.from(tagSet).slice(0, 6),
    };
  }

  private async rankPeopleByAffinity(
    viewerId: string,
    profiles: Array<{ id: string; userId: string; username: string; displayName: string; bio: string | null; location: string | null; disciplines: string[]; interests: string[]; goals: string[]; preferredFormats: string[]; skills: string[]; introVideoUrl: string | null; avatarUrl: string | null; coverUrl: string | null; reputation: { score: number } | null }>,
    summaries: ReturnType<typeof toProfileSummary>[],
  ) {
    const [taste, myProfile] = await Promise.all([
      this.tasteProfile.getTasteProfile(viewerId),
      prisma.profile.findUnique({
        where: { userId: viewerId },
        select: { disciplines: true, interests: true },
      }),
    ]);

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

    const ranked = this.scoring.rankProfiles(candidates, taste, [
      ...(myProfile?.disciplines ?? []),
      ...(myProfile?.interests ?? []),
    ]);
    const scoreMap = new Map(ranked.map((r) => [r.profileId, r.affinityScore]));
    const summaryMap = new Map(summaries.map((s) => [s.id, s]));

    return ranked
      .map((r) => {
        const base = summaryMap.get(r.profileId);
        if (!base) return null;
        return { ...base, affinityScore: scoreMap.get(r.profileId) };
      })
      .filter(Boolean) as ReturnType<typeof toProfileSummary>[];
  }

  private async rankPostsByAffinity<T extends { id: string }>(
    viewerId: string,
    postsRaw: Array<{ id: string; type: string; tags: string[]; publishedAt: Date | null; author: { profile: { disciplines: string[]; interests: string[]; preferredFormats: string[]; reputation: { score: number } | null } | null } }>,
    mapped: T[],
  ): Promise<(T & { affinityScore?: number })[]> {
    const taste = await this.tasteProfile.getTasteProfile(viewerId);
    const candidates = postsRaw.map((p) => ({
      id: p.id,
      type: p.type,
      tags: p.tags,
      publishedAt: p.publishedAt,
      authorDisciplines: p.author.profile?.disciplines ?? [],
      authorInterests: p.author.profile?.interests ?? [],
      authorPreferredFormats: p.author.profile?.preferredFormats ?? [],
      reputationScore: p.author.profile?.reputation?.score ?? 0,
    }));
    const ranked = this.scoring.rankPosts(candidates, taste);
    const order = new Map(ranked.map((r, i) => [r.postId, { i, score: r.affinityScore }]));
    return [...mapped]
      .sort((a, b) => (order.get(a.id)?.i ?? 999) - (order.get(b.id)?.i ?? 999))
      .map((p) => ({
        ...p,
        affinityScore: order.get(p.id)?.score,
      }));
  }

  private buildSuggestions(q: string, disciplines: string[], style?: string) {
    let list = [...SUGGESTIONS];
    if (disciplines.length) list = [...disciplines, ...list];
    if (style) list = [style, ...list];
    if (q) {
      return list.filter((s) => s.toLowerCase().includes(q.toLowerCase())).slice(0, 8);
    }
    return list.slice(0, 8);
  }

  private textFilter(q: string) {
    if (!q) return null;
    return {
      OR: [
        { username: { contains: q, mode: 'insensitive' as const } },
        { displayName: { contains: q, mode: 'insensitive' as const } },
        { bio: { contains: q, mode: 'insensitive' as const } },
        { disciplines: { has: q } },
        { skills: { has: q } },
        { interests: { has: q } },
        { location: { contains: q, mode: 'insensitive' as const } },
      ],
    };
  }

  private resolvePostTypes(contentType?: string) {
    if (!contentType) return undefined;
    const map: Record<string, ('VIDEO' | 'IMAGE' | 'AUDIO' | 'TEXT' | 'PROJECT' | 'CALL')[]> = {
      video: ['VIDEO'],
      imagen: ['IMAGE'],
      image: ['IMAGE'],
      audio: ['AUDIO'],
      texto: ['TEXT'],
      text: ['TEXT'],
      proyecto: ['PROJECT'],
      project: ['PROJECT'],
      oportunidad: ['CALL', 'PROJECT'],
      opportunity: ['CALL', 'PROJECT'],
    };
    return map[contentType.toLowerCase()];
  }
}
