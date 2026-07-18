/**
 * Canonical growth event names — map to RecommendationEvent with entityType GROWTH.
 * No dark-pattern / engagement-bait events.
 */
export const GROWTH_EVENTS = {
  onboarding_started: 'onboarding_started',
  onboarding_completed: 'onboarding_completed',
  creative_dna_generated: 'creative_dna_generated',
  creative_dna_confirmed: 'creative_dna_confirmed',
  profile_progress_viewed: 'profile_progress_viewed',
  first_save: 'first_save',
  first_follow: 'first_follow',
  first_collaboration_request: 'first_collaboration_request',
  first_collaboration_accepted: 'first_collaboration_accepted',
  first_post_published: 'first_post_published',
  session_check_in: 'session_check_in',
  digest_opened: 'digest_opened',
  digest_cta_clicked: 'digest_cta_clicked',
  reengagement_clicked: 'reengagement_clicked',
  notification_opened: 'notification_opened',
  premium_visited: 'premium_visited',
  premium_converted: 'premium_converted',
} as const;

export type GrowthEventName = (typeof GROWTH_EVENTS)[keyof typeof GROWTH_EVENTS];

export const GROWTH_ENTITY = 'GROWTH';
