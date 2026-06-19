import { Profile, ReputationScore } from '@prisma/client';

export type ProfileWithReputation = Profile & {
  reputation: Pick<ReputationScore, 'score' | 'tier'> | ReputationScore | null;
};

export function toProfileSummary(
  profile: ProfileWithReputation,
  options?: { emailVerified?: boolean },
) {
  return {
    id: profile.id,
    userId: profile.userId,
    username: profile.username,
    displayName: profile.displayName,
    bio: profile.bio,
    location: profile.location,
    avatarUrl: profile.avatarUrl,
    coverUrl: profile.coverUrl,
    introVideoUrl: profile.introVideoUrl,
    disciplines: profile.disciplines,
    skills: profile.skills,
    reputationScore: profile.reputation?.score ?? 0,
    reputationTier: profile.reputation?.tier ?? 'EMERGING',
    isVerified: profile.isVerified,
    accountVerified: options?.emailVerified ?? false,
    visibility: profile.visibility,
  };
}

export function normalizeUserPair(userAId: string, userBId: string): [string, string] {
  return userAId < userBId ? [userAId, userBId] : [userBId, userAId];
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
