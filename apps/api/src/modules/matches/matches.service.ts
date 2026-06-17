import { Injectable } from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';
import { toProfileSummary } from '../../common/utils/profile.mapper';

@Injectable()
export class MatchesService {
  async list(userId: string) {
    const matches = await prisma.match.findMany({
      where: {
        status: 'ACTIVE',
        OR: [{ userAId: userId }, { userBId: userId }],
      },
      include: {
        userA: { include: { profile: { include: { reputation: true } } } },
        userB: { include: { profile: { include: { reputation: true } } } },
      },
      orderBy: { matchedAt: 'desc' },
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
