import type { UserSummary } from '@creaap/types';
import { toProfileSummary, type ProfileWithReputation } from './profile.mapper';
import type { User, Profile } from '@prisma/client';

type UserWithProfile = User & {
  profile: (Profile & { reputation?: ProfileWithReputation['reputation'] }) | null;
};

export function toUserSummary(user: UserWithProfile): UserSummary & {
  onboardingCompleted: boolean;
  emailVerified: boolean;
} {
  return {
    id: user.id,
    email: user.email,
    onboardingCompleted: user.onboardingCompleted,
    emailVerified: Boolean(user.emailVerifiedAt),
    profile: user.profile ? toProfileSummary(user.profile as ProfileWithReputation) : null,
  };
}
