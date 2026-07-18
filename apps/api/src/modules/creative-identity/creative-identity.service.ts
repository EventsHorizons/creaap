import { Injectable, NotFoundException } from '@nestjs/common';
import type {
  CreativeDnaDocument,
  CreativeDnaSeeds,
  CreativeIntentProfile,
  CreativeIntentUpdate,
} from '@creaap/types';
import { prisma } from '../../prisma/prisma.service';
import { RecommendationService } from '../recommendations/recommendation.service';
import { GrowthService } from '../growth/growth.service';
import { GROWTH_EVENTS } from '../growth/growth.events';

const SCHEMA_VERSION = 1;

@Injectable()
export class CreativeIdentityService {
  constructor(
    private readonly recommendations: RecommendationService,
    private readonly growth: GrowthService,
  ) {}

  async getMine(userId: string): Promise<{ dna: CreativeDnaDocument | null; summary: string | null }> {
    const profile = await prisma.profile.findUnique({
      where: { userId },
      select: {
        creativeIntent: true,
        disciplines: true,
        interests: true,
        goals: true,
        preferredFormats: true,
        location: true,
      },
    });
    if (!profile) throw new NotFoundException('Profile not found');

    const dna = (profile.creativeIntent as CreativeDnaDocument | null) ?? null;
    if (dna) {
      return { dna, summary: dna.summary ?? this.buildSummary(dna) };
    }

    const inferred = this.inferFromArrays(profile);
    return {
      dna: inferred,
      summary: inferred ? this.buildSummary(inferred) : null,
    };
  }

  async upsertMine(userId: string, update: CreativeIntentUpdate) {
    const profile = await prisma.profile.findUnique({ where: { userId } });
    if (!profile) throw new NotFoundException('Profile not found');

    const previous = (profile.creativeIntent as CreativeDnaDocument | null) ?? null;
    const merged = this.mergeDocument(previous, update, profile);
    const seeds = this.buildSeeds(merged);
    const summary = this.buildSummary(merged);
    const asiSeedScore = this.computeAsiSeed(merged);
    const document: CreativeDnaDocument = {
      ...merged,
      seeds,
      summary,
      asiSeedScore,
      schemaVersion: SCHEMA_VERSION,
      calibratedAt: new Date().toISOString(),
    };

    const denormalized = this.denormalizeArrays(document, profile);

    await prisma.profile.update({
      where: { userId },
      data: {
        creativeIntent: document as object,
        ...denormalized,
      },
    });

    this.recommendations.invalidateTaste(userId);
    await this.trackEvent(userId, previous ? 'dna_confirmed' : 'dna_generated');
    await this.growth.track(
      userId,
      previous ? GROWTH_EVENTS.creative_dna_confirmed : GROWTH_EVENTS.creative_dna_generated,
    );

    return { dna: document, summary };
  }

  /** Inferencia inicial ligera desde tags legacy. */
  inferFromArrays(profile: {
    disciplines: string[];
    interests: string[];
    goals: string[];
    preferredFormats: string[];
    location: string | null;
  }): CreativeDnaDocument | null {
    if (!profile.disciplines.length && !profile.interests.length) return null;

    const primaryDiscipline = profile.disciplines[0] ?? 'Creativo';
    const secondaryDisciplines = profile.disciplines.slice(1, 6);
    const styles = profile.interests.filter((i) => !i.startsWith('account:'));

    const base: CreativeIntentProfile = {
      primaryDiscipline,
      secondaryDisciplines,
      industryRole: 'Artista',
      experienceLevel: 'emerging',
      territory: profile.location ?? '',
      primaryGoal: this.mapGoal(profile.goals[0]),
      commercialIntent: 'side_project',
      collaborationTypes: [],
      discoveryPreferences: [],
      targetAudience: [],
      creativeStyles: styles.slice(0, 8),
      producesFormats: profile.preferredFormats,
      consumesFormats: profile.preferredFormats,
      availability: 'selective',
      learningInterests: [],
      desiredOpportunities: [],
      creativeReferences: [],
      activityPace: 'weekly',
      careerAmbition: 'regional',
      negativeSignals: [],
      schemaVersion: SCHEMA_VERSION,
    };

    return {
      ...base,
      seeds: this.buildSeeds(base),
      summary: this.buildSummary(base),
      asiSeedScore: this.computeAsiSeed(base),
    };
  }

  buildSummary(dna: CreativeIntentProfile): string {
    const role = dna.industryRole || 'creativo';
    const disc = dna.primaryDiscipline || 'multidisciplinar';
    const styles = dna.creativeStyles.slice(0, 2).join(' y ');
    const goal = dna.primaryGoal;
    const goalPhrase =
      goal === 'collaborate'
        ? 'buscando colaborar'
        : goal === 'get_hired'
          ? 'abierto a oportunidades laborales'
          : goal === 'showcase'
            ? 'con foco en mostrar obra'
            : 'construyendo su carrera creativa';

    if (styles) {
      return `Detectamos un perfil de ${role} en ${disc}, con afinidad por ${styles}, ${goalPhrase}.`;
    }
    return `Detectamos un perfil de ${role} en ${disc}, ${goalPhrase}.`;
  }

  buildSeeds(dna: CreativeIntentProfile): CreativeDnaSeeds {
    const tags = [
      dna.primaryDiscipline,
      ...dna.secondaryDisciplines,
      ...dna.creativeStyles,
      ...dna.producesFormats,
      dna.territory,
      dna.primaryGoal,
    ].filter(Boolean);

    return {
      feed: tags.slice(0, 12),
      discover: [dna.primaryDiscipline, ...dna.creativeStyles, ...dna.collaborationTypes].filter(Boolean).slice(0, 12),
      collaboration: [
        dna.primaryDiscipline,
        ...dna.collaborationTypes,
        dna.availability,
      ].filter(Boolean),
      opportunities: [
        ...dna.desiredOpportunities,
        dna.commercialIntent,
        dna.careerAmbition,
      ].filter(Boolean),
    };
  }

  private mergeDocument(
    previous: CreativeDnaDocument | null,
    update: CreativeIntentUpdate,
    profile: {
      disciplines: string[];
      interests: string[];
      goals: string[];
      preferredFormats: string[];
      location: string | null;
    },
  ): CreativeIntentProfile {
    const base =
      previous ??
      this.inferFromArrays(profile) ??
      ({
        primaryDiscipline: profile.disciplines[0] ?? '',
        secondaryDisciplines: [],
        industryRole: 'Artista',
        experienceLevel: 'emerging',
        territory: profile.location ?? '',
        primaryGoal: 'discover_talent',
        commercialIntent: 'hobby',
        collaborationTypes: [],
        discoveryPreferences: [],
        targetAudience: [],
        creativeStyles: [],
        producesFormats: [],
        consumesFormats: [],
        availability: 'selective',
        learningInterests: [],
        desiredOpportunities: [],
        creativeReferences: [],
        activityPace: 'weekly',
        careerAmbition: 'local_scene',
        negativeSignals: [],
        schemaVersion: SCHEMA_VERSION,
      } satisfies CreativeIntentProfile);

    return {
      ...base,
      ...update,
      secondaryDisciplines: update.secondaryDisciplines ?? base.secondaryDisciplines,
      creativeStyles: update.creativeStyles ?? base.creativeStyles,
      producesFormats: update.producesFormats ?? base.producesFormats,
      consumesFormats: update.consumesFormats ?? base.consumesFormats,
      negativeSignals: update.negativeSignals ?? base.negativeSignals,
      collaborationTypes: update.collaborationTypes ?? base.collaborationTypes,
      discoveryPreferences: update.discoveryPreferences ?? base.discoveryPreferences,
      desiredOpportunities: update.desiredOpportunities ?? base.desiredOpportunities,
      learningInterests: update.learningInterests ?? base.learningInterests,
      creativeReferences: update.creativeReferences ?? base.creativeReferences,
      schemaVersion: SCHEMA_VERSION,
    };
  }

  private denormalizeArrays(
    dna: CreativeIntentProfile,
    current: { disciplines: string[]; interests: string[]; goals: string[]; preferredFormats: string[] },
  ) {
    const disciplines = [
      dna.primaryDiscipline,
      ...dna.secondaryDisciplines,
    ].filter((d, i, arr) => d && arr.indexOf(d) === i);

    const accountTags = current.interests.filter((i) => i.startsWith('account:'));
    const interests = [...accountTags, ...dna.creativeStyles].filter(
      (d, i, arr) => d && arr.indexOf(d) === i,
    );

    const preferredFormats = (
      dna.producesFormats.length ? dna.producesFormats : current.preferredFormats
    ).slice(0, 12);

    return {
      ...(disciplines.length ? { disciplines } : {}),
      ...(interests.length ? { interests } : {}),
      ...(preferredFormats.length ? { preferredFormats } : {}),
    };
  }

  private computeAsiSeed(dna: CreativeIntentProfile): number {
    let score = 28;
    if (dna.primaryDiscipline) score += 12;
    if (dna.secondaryDisciplines.length) score += 6;
    if (dna.creativeStyles.length >= 2) score += 8;
    if (dna.producesFormats.length) score += 6;
    if (dna.availability === 'open_now') score += 8;
    if (dna.commercialIntent !== 'hobby') score += 6;
    if (dna.negativeSignals.length) score += 4;
    return Math.min(72, score);
  }

  private mapGoal(raw?: string): CreativeIntentProfile['primaryGoal'] {
    if (!raw) return 'discover_talent';
    const n = raw.toLowerCase();
    if (n.includes('colabor')) return 'collaborate';
    if (n.includes('client') || n.includes('trabaj') || n.includes('empleo')) return 'get_hired';
    if (n.includes('aprend')) return 'learn';
    if (n.includes('public') || n.includes('mostrar')) return 'showcase';
    if (n.includes('monet')) return 'monetize';
    return 'create';
  }

  private async trackEvent(userId: string, type: string) {
    try {
      await prisma.recommendationEvent.create({
        data: {
          userId,
          eventType: type,
          entityType: 'PROFILE',
          entityId: userId,
          metadata: { source: 'creative_identity' },
        },
      });
    } catch {
      // non-blocking analytics
    }
  }
}
