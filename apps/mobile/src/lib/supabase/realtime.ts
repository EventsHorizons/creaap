import { isSupabaseEnabled } from './env';

export type RealtimeTable = 'Notification' | 'Message' | 'PostLike' | 'Match';

type RowChangeHandler = (payload: unknown) => void;

function getClientModule() {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return require('./client') as typeof import('./client');
}

export function subscribeToUserTable(
  table: RealtimeTable,
  userId: string,
  onChange: RowChangeHandler,
): () => void {
  if (!isSupabaseEnabled()) return () => undefined;

  const { getSupabase } = getClientModule();
  const supabase = getSupabase();
  const filterColumn =
    table === 'Message' ? 'senderId' : table === 'Match' ? 'userAId' : 'userId';

  const channel = supabase
    .channel(`realtime:${table}:${userId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table,
        filter: `${filterColumn}=eq.${userId}`,
      },
      (payload) => onChange(payload),
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

export function subscribeToNotifications(userId: string, onChange: RowChangeHandler) {
  return subscribeToUserTable('Notification', userId, onChange);
}

export function subscribeToMessages(userId: string, onChange: RowChangeHandler) {
  return subscribeToUserTable('Message', userId, onChange);
}

export function subscribeToLikes(userId: string, onChange: RowChangeHandler) {
  return subscribeToUserTable('PostLike', userId, onChange);
}

export function subscribeToMatches(userId: string, onChange: RowChangeHandler) {
  if (!isSupabaseEnabled()) return () => undefined;

  const { getSupabase } = getClientModule();
  const supabase = getSupabase();

  const channel = supabase
    .channel(`realtime:Match:${userId}`)
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'Match', filter: `userAId=eq.${userId}` },
      (payload) => onChange(payload),
    )
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'Match', filter: `userBId=eq.${userId}` },
      (payload) => onChange(payload),
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
