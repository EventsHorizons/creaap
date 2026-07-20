/** Canonical sponsored label — must match API `SPONSORED_LABEL`. */
export const SPONSORED_LABEL = 'Patrocinado';

export type SponsoredFeedSlot = {
  id: string;
  kind: 'opportunity' | 'project' | 'event' | 'education';
  label: typeof SPONSORED_LABEL;
  title: string;
  subtitle: string;
  cta: string;
  href?: string;
  discipline?: string;
};
