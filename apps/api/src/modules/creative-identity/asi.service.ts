import { Injectable, NotFoundException } from '@nestjs/common';
import type { ArtistSignatureIndex, AsiVariableId, CreativeDnaDocument } from '@creaap/types';
import { ASI_VARIABLE_WEIGHTS_V1 } from '@creaap/types';
import { prisma } from '../../prisma/prisma.service';

const ASI_SCHEMA_VERSION = 1;

/**
 * Artist Signature Index v1 — motor explicable.
 * ASI ≠ affinityScore. Badge UI permanece detrás de `discoverAsiBadge=false`.
 */
@Injectable()
export class AsiService {
  async getForUser(userId: string): Promise<ArtistSignatureIndex> {
    const profile = await prisma.profile.findUnique({
      where: { userId },
      include: {
        reputation: true,
        portfolioItems: { select: { id: true, title: true, mediaAssetId: true } },
        _count: { select: { portfolioItems: true } },
      },
    });
    if (!profile) throw new NotFoundException('Profile not found');

    const [collabAccepted, savesReceived, follows] = await Promise.all([
      prisma.collaborationRequest.count({
        where: {
          OR: [{ fromUserId: userId }, { toUserId: userId }],
          status: 'ACCEPTED',
        },
      }),
      prisma.collectionItem.count({
        where: { profileId: profile.id },
      }),
      prisma.follow.count({ where: { followingId: userId } }),
    ]);

    const dna = (profile.creativeIntent as CreativeDnaDocument | null) ?? null;
    const variables = this.computeVariables({
      profile,
      portfolioCount: profile._count.portfolioItems,
      portfolioWithMedia: profile.portfolioItems.filter((p) => p.mediaAssetId).length,
      collabAccepted,
      collabClosed: collabAccepted,
      savesReceived,
      follows,
      reputationScore: profile.reputation?.score ?? 0,
      dna,
    });

    const score = this.weightedScore(variables);
    const reasons = this.explain(variables);
    const computedAt = new Date().toISOString();

    const result: ArtistSignatureIndex = {
      score: Math.round(score * 10) / 10,
      schemaVersion: ASI_SCHEMA_VERSION,
      variables,
      reasons,
      computedAt,
    };

    // Persist soft factors without changing reputation.score formula.
    if (profile.reputation) {
      const prev =
        typeof profile.reputation.factors === 'object' && profile.reputation.factors
          ? (profile.reputation.factors as Record<string, unknown>)
          : {};
      await prisma.reputationScore.update({
        where: { profileId: profile.id },
        data: {
          factors: {
            ...prev,
            asi: result as unknown as Record<string, unknown>,
          } as object,
        },
      });
    }

    return result;
  }

  private computeVariables(input: {
    profile: {
      bio: string | null;
      avatarUrl: string | null;
      coverUrl: string | null;
      introVideoUrl: string | null;
      disciplines: string[];
      skills: string[];
      location: string | null;
      isVerified: boolean;
      updatedAt: Date;
    };
    portfolioCount: number;
    portfolioWithMedia: number;
    collabAccepted: number;
    collabClosed: number;
    savesReceived: number;
    follows: number;
    reputationScore: number;
    dna: CreativeDnaDocument | null;
  }): Partial<Record<AsiVariableId, number>> {
    const completeness =
      (input.profile.bio ? 0.2 : 0) +
      (input.profile.avatarUrl ? 0.2 : 0) +
      (input.profile.coverUrl ? 0.1 : 0) +
      (input.profile.introVideoUrl ? 0.15 : 0) +
      (input.profile.disciplines.length ? 0.15 : 0) +
      (input.profile.location ? 0.1 : 0) +
      Math.min(0.1, input.portfolioCount * 0.02);

    const portfolioQuality = Math.min(
      1,
      completeness * 0.5 +
        Math.min(0.5, input.portfolioWithMedia * 0.08) +
        (input.portfolioCount >= 3 ? 0.15 : 0),
    );

    const verifiedCollabs = Math.min(1, input.collabClosed * 0.22 + input.collabAccepted * 0.08);
    const fairCredit = Math.min(1, verifiedCollabs * 0.7 + (input.profile.isVerified ? 0.3 : 0));
    const intentConsistency = input.dna?.calibratedAt
      ? Math.min(1, 0.55 + (input.dna.asiSeedScore ?? 0) / 200)
      : 0.15;
    const qualifiedEngagement = Math.min(
      1,
      input.savesReceived * 0.05 + input.follows * 0.02 + input.collabAccepted * 0.1,
    );
    const filteredReputation = Math.min(1, (input.reputationScore || 0) / 100);
    const daysSinceUpdate =
      (Date.now() - new Date(input.profile.updatedAt).getTime()) / (1000 * 60 * 60 * 24);
    const freshness = daysSinceUpdate < 7 ? 1 : daysSinceUpdate < 30 ? 0.6 : 0.25;
    const diversityBoost = Math.min(
      1,
      (input.profile.disciplines.length + input.profile.skills.length) / 10,
    );

    return {
      portfolio_quality: round01(portfolioQuality),
      verified_collaborations: round01(verifiedCollabs),
      fair_credit: round01(fairCredit),
      intent_consistency: round01(intentConsistency),
      qualified_engagement: round01(qualifiedEngagement),
      filtered_reputation: round01(filteredReputation),
      freshness: round01(freshness),
      diversity_boost: round01(diversityBoost),
    };
  }

  private weightedScore(variables: Partial<Record<AsiVariableId, number>>): number {
    let total = 0;
    for (const { id, weight } of ASI_VARIABLE_WEIGHTS_V1) {
      total += (variables[id] ?? 0) * weight * 100;
    }
    return Math.min(99, Math.max(0, total));
  }

  private explain(variables: Partial<Record<AsiVariableId, number>>): string[] {
    const labels: Record<AsiVariableId, string> = {
      portfolio_quality: 'Portafolio con evidencia de obra',
      verified_collaborations: 'Colaboraciones aceptadas / cerradas',
      fair_credit: 'Señales de crédito y verificación',
      intent_consistency: 'Creative DNA calibrado',
      qualified_engagement: 'Engagement cualificado (saves / follows)',
      filtered_reputation: 'Reputación comunitaria filtrada',
      freshness: 'Actividad reciente',
      diversity_boost: 'Diversidad de disciplinas',
    };
    return (Object.entries(variables) as [AsiVariableId, number][])
      .filter(([, v]) => v >= 0.35)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([id, v]) => `${labels[id]} (${Math.round(v * 100)}%)`);
  }
}

function round01(n: number) {
  return Math.round(Math.min(1, Math.max(0, n)) * 1000) / 1000;
}
