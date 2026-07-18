import type { SceluFeatureFlags } from '@creaap/types';
import { readEnvFlag } from './env';

/**
 * Scelu 2.0 — feature flags.
 * Defaults stay false in code; local `.env` enables product surfaces for demo.
 * See apps/mobile/.env for EXPO_PUBLIC_SCELU_* overrides.
 */
const ENV_PREFIX = 'EXPO_PUBLIC_SCELU_';

function flag(envSuffix: string, defaultValue = false): boolean {
  return readEnvFlag(`${ENV_PREFIX}${envSuffix}`, defaultValue);
}

/** Valores por defecto — evolución incremental sin regresión visual. */
export const DEFAULT_SCELU_FEATURES: SceluFeatureFlags = {
  creativeIntentPanel: false,
  extendedOnboardingIntent: false,
  feedOpportunityCards: false,
  feedNativeSponsored: false,
  portfolioProcessMode: false,
  storyGraphCollaborations: false,
  trustAccreditations: false,
  profileOpportunityBlock: false,
  discoverAsiBadge: false,
  opportunityApplyWithEvidence: false,
  sceneRadarLatam: false,
  premiumAnalytics: false,
  revenuePathPanel: false,
  teamChemistryHint: false,
};

/** Flags resueltos (defaults + overrides por entorno). */
export const SCELU_FEATURES: SceluFeatureFlags = {
  creativeIntentPanel: flag('CREATIVE_INTENT_PANEL'),
  extendedOnboardingIntent: flag('EXTENDED_ONBOARDING_INTENT'),
  feedOpportunityCards: flag('FEED_OPPORTUNITY_CARDS'),
  feedNativeSponsored: flag('FEED_NATIVE_SPONSORED'),
  portfolioProcessMode: flag('PORTFOLIO_PROCESS_MODE'),
  storyGraphCollaborations: flag('STORY_GRAPH_COLLABORATIONS'),
  trustAccreditations: flag('TRUST_ACCREDITATIONS'),
  profileOpportunityBlock: flag('PROFILE_OPPORTUNITY_BLOCK'),
  discoverAsiBadge: flag('DISCOVER_ASI_BADGE'),
  opportunityApplyWithEvidence: flag('OPPORTUNITY_APPLY_WITH_EVIDENCE'),
  sceneRadarLatam: flag('SCENE_RADAR_LATAM'),
  premiumAnalytics: flag('PREMIUM_ANALYTICS'),
  revenuePathPanel: flag('REVENUE_PATH_PANEL'),
  teamChemistryHint: flag('TEAM_CHEMISTRY_HINT'),
};

export function isSceluFeatureEnabled(key: keyof SceluFeatureFlags): boolean {
  return SCELU_FEATURES[key];
}

export function getEnabledSceluFeatures(): (keyof SceluFeatureFlags)[] {
  return (Object.keys(SCELU_FEATURES) as (keyof SceluFeatureFlags)[]).filter(
    (key) => SCELU_FEATURES[key],
  );
}
