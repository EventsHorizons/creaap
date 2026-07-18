/** Canonical sponsored label — never omit in UI. */
export const SPONSORED_LABEL = 'Patrocinado';

export interface SponsoredFeedSlot {
  id: string;
  kind: 'opportunity' | 'project' | 'event' | 'education';
  label: typeof SPONSORED_LABEL;
  title: string;
  subtitle: string;
  cta: string;
  href?: string;
  discipline?: string;
}
