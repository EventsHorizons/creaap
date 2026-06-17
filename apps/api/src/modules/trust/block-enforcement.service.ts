import { Injectable, NotFoundException } from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';

/** User IDs blocked by or blocking the given user (both directions). */
@Injectable()
export class BlockEnforcementService {
  async getExcludedUserIds(userId: string): Promise<string[]> {
    const rows = await prisma.userBlock.findMany({
      where: { OR: [{ blockerId: userId }, { blockedId: userId }] },
      select: { blockerId: true, blockedId: true },
    });
    const ids = new Set<string>();
    for (const row of rows) {
      ids.add(row.blockerId === userId ? row.blockedId : row.blockerId);
    }
    return [...ids];
  }

  async isBlockedEitherWay(userAId: string, userBId: string): Promise<boolean> {
    if (userAId === userBId) return false;
    const block = await prisma.userBlock.findFirst({
      where: {
        OR: [
          { blockerId: userAId, blockedId: userBId },
          { blockerId: userBId, blockedId: userAId },
        ],
      },
    });
    return !!block;
  }

  async getActiveUserIds(userIds: string[]): Promise<Set<string>> {
    if (userIds.length === 0) return new Set();
    const users = await prisma.user.findMany({
      where: { id: { in: userIds }, status: 'ACTIVE' },
      select: { id: true },
    });
    return new Set(users.map((u) => u.id));
  }
}
