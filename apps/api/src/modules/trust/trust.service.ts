import {
  Injectable,
  BadRequestException,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';
import { toProfileSummary } from '../../common/utils/profile.mapper';

@Injectable()
export class TrustService {
  async blockUser(blockerId: string, blockedUserId: string) {
    if (blockerId === blockedUserId) {
      throw new BadRequestException('Cannot block yourself');
    }

    const target = await prisma.user.findUnique({
      where: { id: blockedUserId },
      include: { profile: { include: { reputation: true } } },
    });
    if (!target) throw new NotFoundException('User not found');

    await prisma.userBlock.upsert({
      where: { blockerId_blockedId: { blockerId, blockedId: blockedUserId } },
      create: { blockerId, blockedId: blockedUserId },
      update: {},
    });

    await prisma.follow.deleteMany({
      where: {
        OR: [
          { followerId: blockerId, followingId: blockedUserId },
          { followerId: blockedUserId, followingId: blockerId },
        ],
      },
    });

    return {
      blocked: true,
      user: target.profile
        ? toProfileSummary({ ...target.profile, reputation: target.profile.reputation })
        : null,
    };
  }

  async unblockUser(blockerId: string, blockedUserId: string) {
    await prisma.userBlock.deleteMany({
      where: { blockerId, blockedId: blockedUserId },
    });
    return { blocked: false };
  }

  async listBlocked(blockerId: string) {
    const rows = await prisma.userBlock.findMany({
      where: { blockerId },
      orderBy: { createdAt: 'desc' },
      select: { blockedId: true, createdAt: true },
    });

    const userIds = rows.map((r) => r.blockedId);
    const users = userIds.length
      ? await prisma.user.findMany({
          where: { id: { in: userIds } },
          include: { profile: { include: { reputation: true } } },
        })
      : [];
    const userMap = new Map(users.map((u) => [u.id, u]));

    return {
      data: rows
        .map((row) => {
          const user = userMap.get(row.blockedId);
          if (!user?.profile) return null;
          return {
            blockedAt: row.createdAt.toISOString(),
            profile: toProfileSummary({
              ...user.profile,
              reputation: user.profile.reputation,
            }),
          };
        })
        .filter(Boolean),
    };
  }

  async requestVerification(userId: string, message?: string) {
    const profile = await prisma.profile.findUnique({ where: { userId } });
    if (!profile) throw new NotFoundException('Profile not found');
    if (profile.isVerified) {
      throw new BadRequestException('Profile is already verified');
    }

    const existing = await prisma.verificationRequest.findUnique({ where: { userId } });
    if (existing?.status === 'PENDING') {
      return { status: 'PENDING', message: 'Your verification request is already under review' };
    }

    await prisma.verificationRequest.upsert({
      where: { userId },
      create: { userId, message: message?.trim() || null, status: 'PENDING' },
      update: { message: message?.trim() || null, status: 'PENDING' },
    });

    return { status: 'PENDING', message: 'Verification request submitted' };
  }

  async getVerificationStatus(userId: string) {
    const [profile, request] = await Promise.all([
      prisma.profile.findUnique({ where: { userId }, select: { isVerified: true } }),
      prisma.verificationRequest.findUnique({ where: { userId } }),
    ]);
    return {
      isVerified: profile?.isVerified ?? false,
      requestStatus: request?.status ?? null,
    };
  }

  async assertCanInteract(actorId: string, targetUserId: string) {
    if (actorId === targetUserId) return;

    const blocked = await prisma.userBlock.findFirst({
      where: {
        OR: [
          { blockerId: actorId, blockedId: targetUserId },
          { blockerId: targetUserId, blockedId: actorId },
        ],
      },
    });
    if (blocked) {
      throw new ForbiddenException('Interaction not allowed');
    }

    const target = await prisma.user.findUnique({
      where: { id: targetUserId },
      select: { status: true },
    });
    if (!target || target.status !== 'ACTIVE') {
      throw new ForbiddenException('User is not available');
    }
  }
}
