import { Injectable } from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';
import { toProfileSummary } from '../../common/utils/profile.mapper';
import { profileWithReputationInclude } from '../../common/prisma/includes';

@Injectable()
export class MatchesService {
  async list(userId: string) {
    const matches = await prisma.match.findMany({
      where: {
        status: 'ACTIVE',
        OR: [{ userAId: userId }, { userBId: userId }],
      },
      include: {
        userA: { include: { profile: profileWithReputationInclude } },
        userB: { include: { profile: profileWithReputationInclude } },
      },
      orderBy: { matchedAt: 'desc' },
      take: 50,
    });

    return matches.map((m) => {
      const other = m.userAId === userId ? m.userB : m.userA;
      return {
        id: m.id,
        matchedAt: m.matchedAt.toISOString(),
        user: other.profile
          ? toProfileSummary({ ...other.profile, reputation: other.profile.reputation })
          : null,
      };
    });
  }
}
