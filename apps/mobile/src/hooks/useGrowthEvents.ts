import { apiFetch } from '@/services/api';

/** Client-allowed growth events (must match API allowlist). */
export type ClientGrowthEvent =
  | 'digest_opened'
  | 'digest_cta_clicked'
  | 'reengagement_clicked'
  | 'profile_progress_viewed'
  | 'notification_opened'
  | 'premium_visited'
  | 'premium_converted';

/** Fire-and-forget — never blocks UI. */
export async function trackGrowthEvent(
  event: ClientGrowthEvent,
  metadata: Record<string, unknown> = {},
): Promise<void> {
  try {
    await apiFetch('/growth/events', {
      method: 'POST',
      body: JSON.stringify({ event, metadata }),
    });
  } catch {
    // ignore
  }
}
