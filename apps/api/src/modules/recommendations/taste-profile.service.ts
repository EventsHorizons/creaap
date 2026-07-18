import { Injectable } from '@nestjs/common';
import { SwipeDirection } from '@prisma/client';
import { prisma } from '../../prisma/prisma.service';
import {
  normalizeTag,
  SIGNAL_WEIGHTS,
  type TasteDimension,
  type UserTasteProfile,
  type WeightedTag,
} from './recommendation.types';

@Injectable()
export class TasteProfileService {
  private cache = new Map<string, { profile: UserTasteProfile; expiresAt: number }>();
  private readonly TTL_MS = 60_000;

  async getTasteProfile(userId: string): Promise<UserTasteProfile> {
    const cached = this.cache.get(userId);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.profile;
    }

    const profile = await this.build(userId);
    this.cache.set(userId, { profile, expiresAt: Date.now() + this.TTL_MS });
    return profile;
  }

  invalidate(userId: string) {
    this.cache.delete(userId);
  }

  private async build(userId: string): Promise<UserTasteProfile> {
    const weights = new Map<string, WeightedTag>();
    const negativeWeights = new Map<string, number>();
    let eventCount = 0;

    const add = (raw: string, amount: number, dimension: TasteDimension) => {
      if (!raw || amount === 0) return;
      const value = normalizeTag(raw);
      const existing = weights.get(value);
      if (existing) {
        existing.weight += amount;
      } else {
        weights.set(value, { value: raw.trim(), weight: amount, dimension });
      }
    };

    const addNegative = (raw: string, amount: number) => {
      if (!raw) return;
      const value = normalizeTag(raw);
      negativeWeights.set(value, (negativeWeights.get(value) ?? 0) + amount);
    };

    const [viewerProfile, events, swipes, profileSaves, postSaves] = await Promise.all([
      prisma.profile.findUnique({
        where: { userId },
        select: {
          disciplines: true,
          interests: true,
          goals: true,
          preferredFormats: true,
          creativeIntent: true,
        },
      }),
      prisma.recommendationEvent.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        take: 250,
      }),
      prisma.swipe.findMany({
        where: { actorId: userId },
        orderBy: { createdAt: 'desc' },
        take: 120,
      }),
      prisma.collectionItem.findMany({
        where: {
          profileId: { not: null },
          collection: { ownerId: userId },
        },
        orderBy: { createdAt: 'desc' },
        take: 80,
        select: { profileId: true },
      }),
      prisma.save.findMany({
        where: { userId, postId: { not: null } },
        orderBy: { createdAt: 'desc' },
        take: 80,
        include: { post: { select: { tags: true, type: true } } },
      }),
    ]);

    if (viewerProfile) {
      viewerProfile.disciplines.forEach((d) => add(d, SIGNAL_WEIGHTS.STATIC_DISCIPLINE, 'discipline'));
      viewerProfile.interests.forEach((i) => add(i, SIGNAL_WEIGHTS.STATIC_INTEREST, 'interest'));
      viewerProfile.goals.forEach((g) => add(g, SIGNAL_WEIGHTS.STATIC_GOAL, 'goal'));
      viewerProfile.preferredFormats.forEach((f) => add(f, SIGNAL_WEIGHTS.STATIC_FORMAT, 'format'));

      const intent = viewerProfile.creativeIntent as {
        primaryDiscipline?: string;
        secondaryDisciplines?: string[];
        creativeStyles?: string[];
        primaryGoal?: string;
        territory?: string;
        producesFormats?: string[];
        collaborationTypes?: string[];
        negativeSignals?: string[];
        seeds?: { feed?: string[]; discover?: string[] };
      } | null;

      if (intent) {
        if (intent.primaryDiscipline) {
          add(intent.primaryDiscipline, SIGNAL_WEIGHTS.STATIC_DISCIPLINE * 1.2, 'discipline');
        }
        (intent.secondaryDisciplines ?? []).forEach((d) =>
          add(d, SIGNAL_WEIGHTS.STATIC_DISCIPLINE * 0.7, 'discipline'),
        );
        (intent.creativeStyles ?? []).forEach((s) =>
          add(s, SIGNAL_WEIGHTS.STATIC_INTEREST * 1.1, 'interest'),
        );
        if (intent.primaryGoal) add(intent.primaryGoal, SIGNAL_WEIGHTS.STATIC_GOAL * 1.15, 'goal');
        if (intent.territory) add(intent.territory, SIGNAL_WEIGHTS.STATIC_INTEREST * 0.6, 'interest');
        (intent.producesFormats ?? []).forEach((f) =>
          add(f, SIGNAL_WEIGHTS.STATIC_FORMAT * 1.1, 'format'),
        );
        (intent.collaborationTypes ?? []).forEach((c) =>
          add(c, SIGNAL_WEIGHTS.STATIC_GOAL * 0.8, 'goal'),
        );
        (intent.seeds?.discover ?? []).forEach((t) => add(t, 2.5, 'tag'));
        (intent.seeds?.feed ?? []).forEach((t) => add(t, 2, 'tag'));
        (intent.negativeSignals ?? []).forEach((n) => addNegative(n, 6));
      }
    }

    const profileIdsFromSwipes = swipes
      .filter((s) => s.targetType === 'PROFILE')
      .map((s) => s.targetId);
    const profileIdsFromSaves = profileSaves
      .map((s) => s.profileId)
      .filter((id): id is string => Boolean(id));

    const relatedProfiles =
      profileIdsFromSwipes.length + profileIdsFromSaves.length > 0
        ? await prisma.profile.findMany({
            where: { id: { in: [...new Set([...profileIdsFromSwipes, ...profileIdsFromSaves])] } },
            select: {
              id: true,
              disciplines: true,
              interests: true,
              goals: true,
              preferredFormats: true,
              skills: true,
            },
          })
        : [];

    const profileById = new Map(relatedProfiles.map((p) => [p.id, p]));

    for (const event of events) {
      eventCount += 1;
      const meta = (event.metadata ?? {}) as {
        tags?: string[];
        disciplines?: string[];
        formats?: string[];
        dwellMs?: number;
      };
      const tags = [
        ...(meta.tags ?? []),
        ...(meta.disciplines ?? []),
        ...(meta.formats ?? []),
      ];

      switch (event.eventType) {
        case 'PROFILE_LIKE':
          tags.forEach((t) => add(t, SIGNAL_WEIGHTS.PROFILE_LIKE, 'tag'));
          break;
        case 'CONTENT_INTEREST':
          tags.forEach((t) => add(t, SIGNAL_WEIGHTS.CONTENT_INTEREST, 'tag'));
          break;
        case 'SAVE':
          if (event.entityType === 'PROFILE') {
            tags.forEach((t) => add(t, SIGNAL_WEIGHTS.SAVE_PROFILE, 'tag'));
          } else {
            tags.forEach((t) => add(t, SIGNAL_WEIGHTS.SAVE_POST, 'tag'));
          }
          break;
        case 'FOLLOW':
          tags.forEach((t) => add(t, SIGNAL_WEIGHTS.FOLLOW, 'tag'));
          break;
        case 'POST_LIKE':
          tags.forEach((t) => add(t, SIGNAL_WEIGHTS.POST_LIKE, 'tag'));
          break;
        case 'COLLABORATE':
          tags.forEach((t) => add(t, SIGNAL_WEIGHTS.COLLABORATE, 'tag'));
          break;
        case 'VIEW': {
          const dwell = meta.dwellMs ?? 0;
          if (dwell >= 8000) {
            tags.forEach((t) => add(t, SIGNAL_WEIGHTS.VIEW_LONG, 'tag'));
          } else if (dwell >= 3000) {
            tags.forEach((t) => add(t, SIGNAL_WEIGHTS.VIEW_MEDIUM, 'tag'));
          } else if (dwell > 0 && dwell < 1500) {
            tags.forEach((t) => addNegative(t, 1));
          }
          break;
        }
        default:
          break;
      }
    }

    for (const swipe of swipes) {
      if (swipe.targetType !== 'PROFILE') continue;
      const target = profileById.get(swipe.targetId);
      if (!target) continue;

      const tags = [
        ...target.disciplines,
        ...target.interests,
        ...target.goals,
        ...target.skills,
        ...target.preferredFormats,
      ];
      const baseWeight =
        swipe.direction === SwipeDirection.RIGHT_PROFILE_LIKE
          ? SIGNAL_WEIGHTS.SWIPE_LIKE
          : SIGNAL_WEIGHTS.SWIPE_INTEREST;

      tags.forEach((t) => add(t, baseWeight, 'tag'));

      if (swipe.dwellMs && swipe.dwellMs >= SIGNAL_WEIGHTS.DWELL_BONUS_MS) {
        tags.forEach((t) => add(t, SIGNAL_WEIGHTS.DWELL_BONUS, 'tag'));
      }
    }

    for (const item of profileSaves) {
      if (!item.profileId) continue;
      const target = profileById.get(item.profileId);
      if (!target) continue;
      const tags = [
        ...target.disciplines,
        ...target.interests,
        ...target.preferredFormats,
        ...target.skills,
      ];
      tags.forEach((t) => add(t, SIGNAL_WEIGHTS.SAVE_PROFILE, 'tag'));
    }

    for (const save of postSaves) {
      if (!save.post) continue;
      save.post.tags.forEach((t) => add(t, SIGNAL_WEIGHTS.SAVE_POST, 'tag'));
      add(save.post.type, SIGNAL_WEIGHTS.SAVE_POST * 0.6, 'format');
    }

    return {
      weights,
      negativeWeights,
      eventCount,
      builtAt: new Date(),
    };
  }
}
