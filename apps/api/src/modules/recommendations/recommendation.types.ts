export type TasteDimension = 'discipline' | 'interest' | 'goal' | 'format' | 'tag' | 'skill';

export interface WeightedTag {
  value: string;
  weight: number;
  dimension: TasteDimension;
}

export interface UserTasteProfile {
  /** Normalized tag → accumulated weight */
  weights: Map<string, WeightedTag>;
  /** Tags the user tends to skip quickly */
  negativeWeights: Map<string, number>;
  eventCount: number;
  builtAt: Date;
}

export interface MatchReason {
  key: string;
  label: string;
  strength: 'primary' | 'secondary';
}

export interface ScoredProfile {
  profileId: string;
  score: number;
  /**
   * Compatibilidad viewer ↔ creator (0–99).
   * No es Artist Signature Index (ASI). Ver `@creaap/types` → ArtistSignatureIndex.
   */
  affinityScore: number;
  reasons: MatchReason[];
}

export interface ScoredPost {
  postId: string;
  score: number;
  /**
   * Compatibilidad viewer ↔ post/author (0–99).
   * No es ASI — no usar como badge de “talento integral”.
   */
  affinityScore: number;
  reasons: MatchReason[];
}

export interface ProfileCandidate {
  id: string;
  userId: string;
  username: string;
  displayName: string;
  bio: string | null;
  location: string | null;
  disciplines: string[];
  interests: string[];
  goals: string[];
  preferredFormats: string[];
  skills: string[];
  introVideoUrl: string | null;
  avatarUrl: string | null;
  coverUrl: string | null;
  reputationScore: number;
}

export interface PostCandidate {
  id: string;
  type: string;
  tags: string[];
  publishedAt: Date | null;
  authorDisciplines: string[];
  authorInterests: string[];
  authorPreferredFormats: string[];
  reputationScore: number;
}

export const SIGNAL_WEIGHTS = {
  STATIC_DISCIPLINE: 5,
  STATIC_INTEREST: 4,
  STATIC_GOAL: 3,
  STATIC_FORMAT: 3,
  PROFILE_LIKE: 8,
  CONTENT_INTEREST: 5,
  SAVE_PROFILE: 12,
  SAVE_POST: 7,
  FOLLOW: 10,
  POST_LIKE: 6,
  COLLABORATE: 9,
  VIEW_LONG: 6,
  VIEW_MEDIUM: 3,
  VIEW_SHORT: -1,
  SWIPE_LIKE: 10,
  SWIPE_INTEREST: 6,
  DWELL_BONUS_MS: 5000,
  DWELL_BONUS: 4,
  EXPLORATION_JITTER: 5,
  REPUTATION_CAP: 12,
} as const;

export function normalizeTag(value: string): string {
  return value.trim().toLowerCase();
}
