import type { SearchFilters } from '@creaap/types';

export const SEARCH_DISCIPLINES = [
  'Ilustración',
  'Fotografía',
  'Música',
  'Animación',
  'Diseño',
  'Escritura',
  'Arte digital',
  'Cine',
  'Modelado 3D',
] as const;

export const SEARCH_STYLES = [
  'experimental',
  'minimalista',
  'editorial',
  'retro',
  'conceptual',
  'documental',
  'abstracto',
  'urbano',
] as const;

export const SEARCH_FORMATS = [
  'VIDEO',
  'IMAGE',
  'AUDIO',
  'TEXT',
  'PROJECT',
] as const;

export const SEARCH_FORMAT_LABELS: Record<string, string> = {
  VIDEO: 'Video',
  IMAGE: 'Imagen',
  AUDIO: 'Audio',
  TEXT: 'Texto',
  PROJECT: 'Proyecto',
};

export const SEARCH_CONTENT_TYPES = [
  { id: 'video', label: 'Videos' },
  { id: 'imagen', label: 'Imágenes' },
  { id: 'audio', label: 'Audio' },
  { id: 'texto', label: 'Texto' },
  { id: 'proyecto', label: 'Proyectos' },
  { id: 'oportunidad', label: 'Oportunidades' },
] as const;

export const SEARCH_LOCATIONS = [
  'Madrid',
  'Barcelona',
  'Ciudad de México',
  'Buenos Aires',
  'Bogotá',
  'Remote',
] as const;

export const SEARCH_TIERS = [
  { id: 'EMERGING', label: 'Emerging' },
  { id: 'GROWING', label: 'Growing' },
  { id: 'ESTABLISHED', label: 'Established' },
  { id: 'PRO', label: 'Pro' },
] as const;

export interface SearchFilterState {
  discipline?: string;
  style?: string;
  format?: string;
  location?: string;
  contentType?: string;
  experienceTier?: string;
  sortBy?: 'recent' | 'affinity';
}

export const EMPTY_SEARCH_FILTERS: SearchFilterState = {};

export function hasActiveFilters(filters: SearchFilterState): boolean {
  return !!(
    filters.discipline ||
    filters.style ||
    filters.format ||
    filters.location ||
    filters.contentType ||
    filters.experienceTier ||
    filters.sortBy === 'affinity'
  );
}

export function toSearchFilters(query: string, filters: SearchFilterState): SearchFilters {
  return {
    q: query.trim() || undefined,
    disciplines: filters.discipline ? [filters.discipline] : undefined,
    style: filters.style,
    format: filters.format,
    location: filters.location,
    contentType: filters.contentType,
    experienceTier: filters.experienceTier,
    sortBy: filters.sortBy,
  };
}

export function filterChipLabels(filters: SearchFilterState): { key: keyof SearchFilterState; label: string }[] {
  const chips: { key: keyof SearchFilterState; label: string }[] = [];
  if (filters.discipline) chips.push({ key: 'discipline', label: filters.discipline });
  if (filters.style) chips.push({ key: 'style', label: filters.style });
  if (filters.format) chips.push({ key: 'format', label: SEARCH_FORMAT_LABELS[filters.format] ?? filters.format });
  if (filters.location) chips.push({ key: 'location', label: filters.location });
  if (filters.contentType) {
    const ct = SEARCH_CONTENT_TYPES.find((c) => c.id === filters.contentType);
    chips.push({ key: 'contentType', label: ct?.label ?? filters.contentType });
  }
  if (filters.experienceTier) {
    const tier = SEARCH_TIERS.find((t) => t.id === filters.experienceTier);
    chips.push({ key: 'experienceTier', label: tier?.label ?? filters.experienceTier });
  }
  if (filters.sortBy === 'affinity') chips.push({ key: 'sortBy', label: 'Alta afinidad' });
  return chips;
}
