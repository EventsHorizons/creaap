import { normalizeTag } from './recommendation.types';

/** Boost por solapamiento con CreativeDNA seeds (Entrega 06). */
export function dnaSeedBoost(candidateTags: string[], seeds: string[]): number {
  if (!seeds.length || !candidateTags.length) return 0;
  const seedSet = new Set(seeds.map(normalizeTag).filter(Boolean));
  if (!seedSet.size) return 0;
  let hits = 0;
  for (const tag of candidateTags) {
    if (seedSet.has(normalizeTag(tag))) hits += 1;
  }
  return Math.min(18, hits * 4);
}

export function extractDnaSeeds(
  creativeIntent: unknown,
  kind: 'discover' | 'feed',
): string[] {
  if (!creativeIntent || typeof creativeIntent !== 'object') return [];
  const doc = creativeIntent as {
    seeds?: { discover?: string[]; feed?: string[] };
    primaryDiscipline?: string;
    secondaryDisciplines?: string[];
    creativeStyles?: string[];
  };
  const fromSeeds = doc.seeds?.[kind] ?? [];
  if (fromSeeds.length) return fromSeeds.filter(Boolean).slice(0, 16);
  return [
    doc.primaryDiscipline,
    ...(doc.secondaryDisciplines ?? []),
    ...(doc.creativeStyles ?? []),
  ].filter((x): x is string => Boolean(x)).slice(0, 16);
}
