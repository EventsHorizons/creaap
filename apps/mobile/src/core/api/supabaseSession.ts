import { isSupabaseEnabled } from '../../lib/supabase/env';

function getClientModule() {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return require('../../lib/supabase/client') as typeof import('../../lib/supabase/client');
}

export async function getSupabaseAccessToken(): Promise<string | null> {
  if (!isSupabaseEnabled()) return null;
  const { supabaseGetAccessToken } = getClientModule();
  return supabaseGetAccessToken();
}

export async function refreshSupabaseSession(): Promise<boolean> {
  if (!isSupabaseEnabled()) return false;
  const { getSupabase } = getClientModule();
  const { data, error } = await getSupabase().auth.refreshSession();
  return !error && Boolean(data.session?.access_token);
}
