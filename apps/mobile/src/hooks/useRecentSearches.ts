import { useCallback, useEffect, useState } from 'react';
import {
  clearRecentSearches,
  loadRecentSearches,
  removeRecentSearch,
  saveRecentSearch,
} from '@/services/recentSearches';

export function useRecentSearches() {
  const [recent, setRecent] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    loadRecentSearches().then((items) => {
      setRecent(items);
      setReady(true);
    });
  }, []);

  const add = useCallback(async (query: string) => {
    const next = await saveRecentSearch(query);
    setRecent(next);
    return next;
  }, []);

  const remove = useCallback(async (query: string) => {
    const next = await removeRecentSearch(query);
    setRecent(next);
  }, []);

  const clear = useCallback(async () => {
    await clearRecentSearches();
    setRecent([]);
  }, []);

  return { recent, ready, add, remove, clear };
}
