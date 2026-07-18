import { Injectable } from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';
import { GROWTH_ENTITY, GROWTH_EVENTS, type GrowthEventName } from './growth.events';

export interface GrowthProgressSignal {
  id: string;
  label: string;
  detail: string;
  complete: boolean;
  route?: string;
}

export interface GrowthProgress {
  score: number;
  signals: GrowthProgressSignal[];
  headline: string;
}

export interface GrowthDigest {
  periodKey: string;
  title: string;
  lines: string[];
  cta?: { label: string; route: string };
}

@Injectable()
export class GrowthService {
  /**
   * Persist growth analytics (non-blocking callers should catch).
   * first_* events are written once per user.
   */
  async track(
    userId: string,
    event: GrowthEventName,
    metadata: Record<string, unknown> = {},
  ): Promise<void> {
    try {
      if (event.startsWith('first_')) {
        const existing = await prisma.recommendationEvent.findFirst({
          where: { userId, eventType: event, entityType: GROWTH_ENTITY },
          select: { id: true },
        });
        if (existing) return;
      }

      await prisma.recommendationEvent.create({
        data: {
          userId,
          eventType: event,
          entityType: GROWTH_ENTITY,
          entityId: userId,
          metadata: {
            ...metadata,
            source: 'growth',
            trackedAt: new Date().toISOString(),
          },
        },
      });
    } catch {
      // never block product paths
    }
  }

  async getProgress(userId: string): Promise<GrowthProgress> {
    const profile = await prisma.profile.findUnique({
      where: { userId },
      include: {
        portfolioItems: { select: { id: true, mediaAssetId: true }, take: 20 },
        reputation: { select: { score: true } },
        _count: { select: { portfolioItems: true } },
      },
    });

    const [dnaEvent, collabAccepted, postsPublished] = await Promise.all([
      prisma.recommendationEvent.findFirst({
        where: {
          userId,
          eventType: { in: [GROWTH_EVENTS.creative_dna_generated, GROWTH_EVENTS.creative_dna_confirmed, 'dna_generated', 'dna_confirmed'] },
        },
        select: { id: true },
      }),
      prisma.collaborationRequest.count({
        where: {
          OR: [{ fromUserId: userId }, { toUserId: userId }],
          status: 'ACCEPTED',
        },
      }),
      prisma.post.count({
        where: { authorId: userId, publishedAt: { not: null } },
      }),
    ]);

    const hasBio = Boolean(profile?.bio?.trim());
    const hasAvatar = Boolean(profile?.avatarUrl);
    const hasDisciplines = (profile?.disciplines?.length ?? 0) > 0;
    const hasPortfolio = (profile?._count.portfolioItems ?? 0) > 0;
    const portfolioWithMedia = profile?.portfolioItems.filter((p) => p.mediaAssetId).length ?? 0;
    const hasDna = Boolean(profile?.creativeIntent) || Boolean(dnaEvent);

    const signals: GrowthProgressSignal[] = [
      {
        id: 'identity',
        label: 'Identidad visible',
        detail: hasAvatar && hasBio ? 'Avatar y bio listos' : 'Añade avatar y bio para que te encuentren',
        complete: hasAvatar && hasBio,
        route: '/edit-profile',
      },
      {
        id: 'disciplines',
        label: 'Disciplinas',
        detail: hasDisciplines ? 'Tu escena está definida' : 'Define al menos una disciplina',
        complete: hasDisciplines,
        route: '/edit-profile',
      },
      {
        id: 'dna',
        label: 'Creative DNA',
        detail: hasDna ? 'Tu intención guía Discover y el feed' : 'Calibra tu DNA para mejores recomendaciones',
        complete: hasDna,
        route: '/(onboarding)/intent',
      },
      {
        id: 'portfolio',
        label: 'Portfolio',
        detail:
          portfolioWithMedia > 0
            ? `${portfolioWithMedia} piezas con media`
            : hasPortfolio
              ? 'Añade media a tus piezas'
              : 'Sube obra para fortalecer tu perfil vivo',
        complete: portfolioWithMedia > 0,
        route: '/create',
      },
      {
        id: 'publish',
        label: 'Primera publicación',
        detail: postsPublished > 0 ? 'Ya compartes obra en el feed' : 'Publica para aparecer en descubrimiento',
        complete: postsPublished > 0,
        route: '/create',
      },
      {
        id: 'collab',
        label: 'Colaboración',
        detail:
          collabAccepted > 0
            ? `${collabAccepted} colaboración(es) aceptada(s)`
            : 'Conecta y acepta una colaboración real',
        complete: collabAccepted > 0,
        route: '/(tabs)/discover',
      },
    ];

    const completeCount = signals.filter((s) => s.complete).length;
    const score = Math.round((completeCount / signals.length) * 100);
    const next = signals.find((s) => !s.complete);

    const headline =
      score >= 85
        ? 'Tu perfil está listo para atraer colaboraciones serias'
        : next
          ? `Siguiente paso: ${next.label.toLowerCase()}`
          : 'Sigue construyendo tu presencia creativa';

    return { score, signals, headline };
  }

  async getDigest(userId: string): Promise<GrowthDigest> {
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - 7);
    const periodKey = `digest-${weekStart.toISOString().slice(0, 10)}`;

    const [saves, collabs, matches, meaningful, opportunities, hasDna] = await Promise.all([
      prisma.save.count({ where: { userId, createdAt: { gte: weekStart } } }),
      prisma.collaborationRequest.count({
        where: {
          OR: [{ fromUserId: userId }, { toUserId: userId }],
          createdAt: { gte: weekStart },
        },
      }),
      prisma.match.count({
        where: {
          OR: [{ userAId: userId }, { userBId: userId }],
          matchedAt: { gte: weekStart },
          status: 'ACTIVE',
        },
      }),
      prisma.recommendationEvent.count({
        where: {
          userId,
          createdAt: { gte: weekStart },
          eventType: { in: ['VIEW', 'SAVE', 'FOLLOW', 'COLLABORATE'] },
        },
      }),
      prisma.post.count({
        where: {
          type: { in: ['PROJECT', 'CALL'] },
          visibility: 'PUBLIC',
          publishedAt: { gte: weekStart },
        },
      }),
      prisma.profile.findUnique({
        where: { userId },
        select: { creativeIntent: true },
      }),
    ]);

    const lines: string[] = [];
    if (matches > 0) lines.push(`${matches} nuevas conexiones afines`);
    if (collabs > 0) lines.push(`${collabs} movimientos de colaboración`);
    if (saves > 0) lines.push(`${saves} referencias guardadas`);
    if (opportunities > 0) lines.push(`${opportunities} oportunidades en la red`);
    if (hasDna?.creativeIntent && meaningful > 0) {
      lines.push('Tu Creative DNA sigue afinando Discover y el feed');
    }
    if (lines.length === 0) {
      lines.push('Esta semana: explora Inicio para encontrar talento alineado a tu intención');
    }

    return {
      periodKey,
      title: 'Tu resumen creativo',
      lines: lines.slice(0, 4),
      cta: {
        label: matches > 0 || collabs > 0 ? 'Ver conexiones' : 'Descubrir creativos',
        route: matches > 0 || collabs > 0 ? '/(tabs)/connect' : '/(tabs)/discover',
      },
    };
  }
}
