import type { CursorIconName } from '@design-system/icons';
import type { ReputationTier } from '@creaap/types';

export type ProfileContentTab =
  | 'posts'
  | 'videos'
  | 'photos'
  | 'audio'
  | 'saved'
  | 'collabs';

export const PROFILE_CONTENT_TABS: {
  id: ProfileContentTab;
  label: string;
  icon: CursorIconName;
}[] = [
  { id: 'posts', label: 'Todo', icon: 'layers' },
  { id: 'videos', label: 'Videos', icon: 'video' },
  { id: 'photos', label: 'Fotos', icon: 'image' },
  { id: 'audio', label: 'Audio', icon: 'play' },
  { id: 'saved', label: 'Guardados', icon: 'bookmark' },
  { id: 'collabs', label: 'Colaboraciones', icon: 'handshake' },
];

export const REPUTATION_TIER_LABELS: Record<ReputationTier, string> = {
  EMERGING: 'Emergente',
  GROWING: 'En crecimiento',
  ESTABLISHED: 'Consolidado',
  PRO: 'Pro',
};

export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 10_000) return `${Math.round(n / 1000)}k`;
  if (n >= 1_000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  return String(n);
}
