import { useQuery } from '@tanstack/react-query';

import { apiFetch } from '@/services/api';

import type { SearchAutocompleteResult, SearchFilters, SearchResponse } from '@creaap/types';



function buildSearchParams(filters: SearchFilters) {

  const params = new URLSearchParams();

  if (filters.q?.trim()) params.set('q', filters.q.trim());

  if (filters.location) params.set('location', filters.location);

  if (filters.contentType) params.set('contentType', filters.contentType);

  if (filters.experienceTier) params.set('experienceTier', filters.experienceTier);

  if (filters.format) params.set('format', filters.format);

  if (filters.style) params.set('style', filters.style);

  if (filters.sortBy) params.set('sortBy', filters.sortBy);

  filters.disciplines?.forEach((d) => params.append('disciplines', d));

  const qs = params.toString();

  return qs ? `?${qs}` : '';

}



export function useSearch(filters: SearchFilters, enabled = true) {

  return useQuery({

    queryKey: ['search', filters],

    queryFn: () => apiFetch<SearchResponse>(`/search${buildSearchParams(filters)}`),

    enabled,

    staleTime: 15_000,

    placeholderData: (prev) => prev,

  });

}



export function useSearchAutocomplete(q: string, enabled = true) {

  const trimmed = q.trim();

  return useQuery({

    queryKey: ['search', 'autocomplete', trimmed],

    queryFn: () =>

      apiFetch<SearchAutocompleteResult>(

        `/search/autocomplete?q=${encodeURIComponent(trimmed)}`,

      ),

    enabled: enabled && trimmed.length >= 2,

    staleTime: 10_000,

  });

}



/** Discover panel — featured artists and suggestions without query */

export function useSearchDiscover(enabled = true) {

  return useSearch({}, enabled);

}


