import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { ProfileDetail } from '@creaap/types';
import { normalizeProfile } from './normalize-profile';

describe('normalizeProfile', () => {
  it('fills missing arrays and stats', () => {
    const input = {
      id: '1',
      username: 'ada',
      displayName: 'Ada',
      reputationScore: 42,
    } as ProfileDetail;

    const out = normalizeProfile(input);
    assert.deepEqual(out.interests, []);
    assert.deepEqual(out.goals, []);
    assert.equal(out.openToCollaborate, false);
    assert.equal(out.stats?.reputation, 42);
    assert.equal(out.stats?.posts, 0);
  });

  it('preserves existing stats', () => {
    const input = {
      id: '2',
      username: 'bob',
      displayName: 'Bob',
      stats: { followers: 10, following: 2, saved: 1, collaborations: 3, posts: 5, reputation: 9 },
    } as ProfileDetail;

    const out = normalizeProfile(input);
    assert.equal(out.stats?.followers, 10);
  });
});
