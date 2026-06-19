import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/services/api';
import type { RetentionCheckInResult, RetentionHome } from '@creaap/types';
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const CHECKIN_KEY = 'creaap_retention_checkin_date';

async function readCheckInDate(): Promise<string | null> {
  if (Platform.OS === 'web') return localStorage.getItem(CHECKIN_KEY);
  return SecureStore.getItemAsync(CHECKIN_KEY);
}

async function writeCheckInDate(date: string): Promise<void> {
  if (Platform.OS === 'web') {
    localStorage.setItem(CHECKIN_KEY, date);
    return;
  }
  await SecureStore.setItemAsync(CHECKIN_KEY, date);
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function useRetentionHome(enabled = true) {
  return useQuery({
    queryKey: ['retention', 'home'],
    queryFn: () => apiFetch<RetentionHome>('/retention/home'),
    enabled,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  });
}

export function useRetentionCheckIn() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const last = await readCheckInDate();
      const today = todayKey();
      if (last === today) {
        const cached = queryClient.getQueryData<RetentionHome>(['retention', 'home']);
        if (cached) return cached.checkIn;
        const home = await apiFetch<RetentionHome>('/retention/home');
        return home.checkIn;
      }
      const result = await apiFetch<RetentionCheckInResult>('/retention/check-in', {
        method: 'POST',
      });
      await writeCheckInDate(today);
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retention'] });
    },
  });
}

export function useSavedPosts(limit = 12) {
  return useQuery({
    queryKey: ['feed', 'saved', limit],
    queryFn: () =>
      apiFetch<{ data: import('@creaap/types').FeedPost[] }>(`/feed/saved?limit=${limit}`),
    staleTime: 30_000,
  });
}
