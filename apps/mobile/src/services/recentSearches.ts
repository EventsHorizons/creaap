import * as SecureStore from 'expo-secure-store';

const STORAGE_KEY = 'creaap_recent_searches';
const MAX_ITEMS = 8;

export async function loadRecentSearches(): Promise<string[]> {
  try {
    const raw = await SecureStore.getItemAsync(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === 'string').slice(0, MAX_ITEMS);
  } catch {
    return [];
  }
}

export async function saveRecentSearch(query: string): Promise<string[]> {
  const trimmed = query.trim();
  if (!trimmed) return loadRecentSearches();

  const existing = await loadRecentSearches();
  const next = [trimmed, ...existing.filter((item) => item.toLowerCase() !== trimmed.toLowerCase())].slice(
    0,
    MAX_ITEMS,
  );

  await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(next)).catch(() => undefined);
  return next;
}

export async function removeRecentSearch(query: string): Promise<string[]> {
  const existing = await loadRecentSearches();
  const next = existing.filter((item) => item !== query);
  await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(next)).catch(() => undefined);
  return next;
}

export async function clearRecentSearches(): Promise<void> {
  await SecureStore.deleteItemAsync(STORAGE_KEY).catch(() => undefined);
}
