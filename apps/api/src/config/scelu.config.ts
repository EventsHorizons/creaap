import type { SceluFeatureFlags } from '@creaap/types';

function parseBool(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value === '') return fallback;
  const normalized = value.trim().toLowerCase();
  if (normalized === '1' || normalized === 'true' || normalized === 'yes') return true;
  if (normalized === '0' || normalized === 'false' || normalized === 'no') return false;
  return fallback;
}

/** Defaults API — alineados con mobile (todo apagado hasta activar por env). */
export const DEFAULT_SCELU_API_FEATURES: SceluFeatureFlags = {
  creativeIntentPanel: false,
  extendedOnboardingIntent: false,
  feedOpportunityCards: false,
  feedNativeSponsored: false,
  portfolioProcessMode: false,
  storyGraphCollaborations: false,
  trustAccreditations: false,
  profileOpportunityBlock: false,
  /**
   * ASI badge en Discover: mantener false hasta implementar ArtistSignatureIndex
   * (no confundir con affinityScore del ranking actual).
   */
  discoverAsiBadge: false,
  opportunityApplyWithEvidence: false,
  sceneRadarLatam: false,
  premiumAnalytics: false,
  revenuePathPanel: false,
  teamChemistryHint: false,
};

const ENV_MAP: Record<keyof SceluFeatureFlags, string> = {
  creativeIntentPanel: 'SCELU_CREATIVE_INTENT_PANEL',
  extendedOnboardingIntent: 'SCELU_EXTENDED_ONBOARDING_INTENT',
  feedOpportunityCards: 'SCELU_FEED_OPPORTUNITY_CARDS',
  feedNativeSponsored: 'SCELU_FEED_NATIVE_SPONSORED',
  portfolioProcessMode: 'SCELU_PORTFOLIO_PROCESS_MODE',
  storyGraphCollaborations: 'SCELU_STORY_GRAPH_COLLABORATIONS',
  trustAccreditations: 'SCELU_TRUST_ACCREDITATIONS',
  profileOpportunityBlock: 'SCELU_PROFILE_OPPORTUNITY_BLOCK',
  discoverAsiBadge: 'SCELU_DISCOVER_ASI_BADGE',
  opportunityApplyWithEvidence: 'SCELU_OPPORTUNITY_APPLY_WITH_EVIDENCE',
  sceneRadarLatam: 'SCELU_SCENE_RADAR_LATAM',
  premiumAnalytics: 'SCELU_PREMIUM_ANALYTICS',
  revenuePathPanel: 'SCELU_REVENUE_PATH_PANEL',
  teamChemistryHint: 'SCELU_TEAM_CHEMISTRY_HINT',
};

/** Resuelve flags desde process.env (ConfigService.get equivalente). */
export function resolveSceluFeatures(
  env: NodeJS.ProcessEnv = process.env,
): SceluFeatureFlags {
  const result = { ...DEFAULT_SCELU_API_FEATURES };
  for (const key of Object.keys(ENV_MAP) as (keyof SceluFeatureFlags)[]) {
    result[key] = parseBool(env[ENV_MAP[key]], DEFAULT_SCELU_API_FEATURES[key]);
  }
  return result;
}

export const SCELU_API_CONFIG = {
  productVersion: '2.0',
  internalName: 'Scelu',
  displayName: 'Creaap',
  intentSchemaVersion: 1,
  /** Grace period (días) antes de exigir acreditación en colaboraciones cerradas. */
  accreditationGraceDays: 14,
  /** Máx. cards patrocinadas por cada N items de feed (PLUS 7). */
  sponsoredFeedRatio: 20,
} as const;
