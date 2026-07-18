import { Injectable } from '@nestjs/common';
import {
  normalizeTag,
  SIGNAL_WEIGHTS,
  type MatchReason,
  type PostCandidate,
  type ProfileCandidate,
  type ScoredPost,
  type ScoredProfile,
  type UserTasteProfile,
} from './recommendation.types';

/**
 * Scoring de afinidad (taste + tags + señales).
 * El campo `affinityScore` NO es Artist Signature Index (ASI).
 * ASI vive como contrato en `@creaap/types` y permanece detrás de `discoverAsiBadge=false`.
 */
@Injectable()
export class ScoringService {
  rankProfiles(
    candidates: ProfileCandidate[],
    taste: UserTasteProfile,
    viewerDisciplines: string[] = [],
  ): ScoredProfile[] {
    const viewerSet = new Set(viewerDisciplines.map(normalizeTag));

    return candidates
      .map((profile) => {
        const { score, reasons } = this.scoreProfile(profile, taste, viewerSet);
        return {
          profileId: profile.id,
          score,
          affinityScore: Math.min(99, Math.round(score)),
          reasons,
        };
      })
      .sort((a, b) => b.score - a.score);
  }

  rankPosts(
    candidates: PostCandidate[],
    taste: UserTasteProfile,
    activeDiscipline?: string,
  ): ScoredPost[] {
    return candidates
      .map((post) => {
        const { score, reasons } = this.scorePost(post, taste, activeDiscipline);
        return {
          postId: post.id,
          score,
          affinityScore: Math.min(99, Math.round(score)),
          reasons,
          publishedAt: post.publishedAt?.getTime() ?? 0,
        };
      })
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return b.publishedAt - a.publishedAt;
      })
      .map(({ postId, score, affinityScore, reasons }) => ({
        postId,
        score,
        affinityScore,
        reasons,
      }));
  }

  scoreProfile(
    profile: ProfileCandidate,
    taste: UserTasteProfile,
    viewerDisciplines: Set<string>,
  ): { score: number; reasons: MatchReason[] } {
    let score = 28;
    const reasonCandidates: Array<{ key: string; label: string; weight: number }> = [];

    const bump = (raw: string, basePoints: number, reasonLabel: string, key: string) => {
      const norm = normalizeTag(raw);
      const tasteEntry = taste.weights.get(norm);
      const tasteBoost = tasteEntry ? Math.min(tasteEntry.weight * 1.8, 24) : 0;
      const negative = taste.negativeWeights.get(norm) ?? 0;
      const total = basePoints + tasteBoost - negative * 0.8;
      if (total <= 0) return;
      score += total;
      reasonCandidates.push({ key, label: reasonLabel, weight: total });
    };

    for (const discipline of profile.disciplines) {
      const norm = normalizeTag(discipline);
      if (viewerDisciplines.has(norm)) {
        bump(discipline, 14, `Compartís ${this.formatLabel(discipline)}`, `shared-${norm}`);
      }
      bump(discipline, 6, `Por tu interés en ${this.formatLabel(discipline)}`, `discipline-${norm}`);
    }

    for (const interest of profile.interests) {
      bump(interest, 5, `Conecta con tu gusto por ${this.formatLabel(interest)}`, `interest-${normalizeTag(interest)}`);
    }

    for (const goal of profile.goals) {
      bump(goal, 4, `Objetivos similares: ${this.formatLabel(goal)}`, `goal-${normalizeTag(goal)}`);
    }

    for (const format of profile.preferredFormats) {
      bump(format, 5, `Formato que exploras: ${this.formatLabel(format)}`, `format-${normalizeTag(format)}`);
    }

    for (const skill of profile.skills) {
      bump(skill, 3, `Estilo ${this.formatLabel(skill)}`, `skill-${normalizeTag(skill)}`);
    }

    if (profile.reputationScore > 0) {
      const repBoost = Math.min(profile.reputationScore / 8, SIGNAL_WEIGHTS.REPUTATION_CAP);
      score += repBoost;
      if (repBoost >= 4) {
        reasonCandidates.push({
          key: 'reputation',
          label: 'Perfil con buena reputación en la comunidad',
          weight: repBoost,
        });
      }
    }

    if (profile.introVideoUrl) {
      const videoTaste = taste.weights.get(normalizeTag('video'))?.weight ?? 0;
      if (videoTaste > 0) {
        score += 4;
        reasonCandidates.push({
          key: 'video-format',
          label: 'Sueles conectar con creadores en video',
          weight: 4,
        });
      }
    }

    score += Math.random() * SIGNAL_WEIGHTS.EXPLORATION_JITTER;

    return {
      score,
      reasons: this.pickTopReasons(reasonCandidates),
    };
  }

  scorePost(
    post: PostCandidate,
    taste: UserTasteProfile,
    activeDiscipline?: string,
  ): { score: number; reasons: MatchReason[] } {
    let score = 20;
    const reasonCandidates: Array<{ key: string; label: string; weight: number }> = [];

    const bump = (raw: string, basePoints: number, reasonLabel: string, key: string) => {
      const norm = normalizeTag(raw);
      const tasteEntry = taste.weights.get(norm);
      const tasteBoost = tasteEntry ? Math.min(tasteEntry.weight * 1.5, 20) : 0;
      const total = basePoints + tasteBoost;
      if (total <= 0) return;
      score += total;
      reasonCandidates.push({ key, label: reasonLabel, weight: total });
    };

    for (const tag of post.tags) {
      bump(tag, 4, `Relacionado con ${this.formatLabel(tag)}`, `tag-${normalizeTag(tag)}`);
    }

    for (const discipline of post.authorDisciplines) {
      bump(discipline, 5, `De un perfil en ${this.formatLabel(discipline)}`, `author-${normalizeTag(discipline)}`);
      if (activeDiscipline && normalizeTag(discipline) === normalizeTag(activeDiscipline)) {
        score += 8;
        reasonCandidates.push({
          key: `filter-${normalizeTag(activeDiscipline)}`,
          label: `Coincide con ${this.formatLabel(activeDiscipline)}`,
          weight: 8,
        });
      }
    }

    for (const interest of post.authorInterests) {
      bump(interest, 3, `Por tu interés en ${this.formatLabel(interest)}`, `interest-${normalizeTag(interest)}`);
    }

    bump(post.type, 3, `Formato ${this.formatLabel(post.type)}`, `type-${normalizeTag(post.type)}`);

    if (post.reputationScore > 0) {
      score += Math.min(post.reputationScore / 10, 6);
    }

    score += Math.random() * 3;

    return {
      score,
      reasons: this.pickTopReasons(reasonCandidates),
    };
  }

  private pickTopReasons(candidates: Array<{ key: string; label: string; weight: number }>): MatchReason[] {
    const unique = new Map<string, { key: string; label: string; weight: number }>();
    for (const c of candidates) {
      const prev = unique.get(c.key);
      if (!prev || c.weight > prev.weight) unique.set(c.key, c);
    }

    const sorted = [...unique.values()].sort((a, b) => b.weight - a.weight).slice(0, 2);
    return sorted.map((item, index) => ({
      key: item.key,
      label: item.label,
      strength: index === 0 ? 'primary' : 'secondary',
    }));
  }

  private formatLabel(value: string): string {
    const lower = value.trim().toLowerCase();
    if (!lower) return value;
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  }
}
