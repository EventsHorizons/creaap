import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { CollabStatus } from '@prisma/client';
import { prisma } from '../../prisma/prisma.service';
import { toProfileSummary } from '../../common/utils/profile.mapper';
import { SocialNotificationsService } from '../social/social-notifications.service';
import { GrowthService } from '../growth/growth.service';
import { GROWTH_EVENTS } from '../growth/growth.events';

@Injectable()
export class CollaborationsService {
  constructor(
    private socialNotifications: SocialNotificationsService,
    private growth: GrowthService,
  ) {}

  async getInbox(userId: string) {
    const [received, sent] = await Promise.all([
      prisma.collaborationRequest.findMany({
        where: { toUserId: userId, status: { in: ['PENDING', 'ACCEPTED'] } },
        orderBy: { createdAt: 'desc' },
        take: 50,
        include: {
          fromUser: { include: { profile: { include: { reputation: true } } } },
        },
      }),
      prisma.collaborationRequest.findMany({
        where: { fromUserId: userId, status: { in: ['PENDING', 'ACCEPTED'] } },
        orderBy: { createdAt: 'desc' },
        take: 50,
        include: {
          toUser: { include: { profile: { include: { reputation: true } } } },
        },
      }),
    ]);

    return {
      received: received.map((r) => this.mapItem(r, r.fromUser.profile, 'received')),
      sent: sent.map((r) => this.mapItem(r, r.toUser.profile, 'sent')),
    };
  }

  async respond(userId: string, id: string, action: 'accept' | 'decline' | 'cancel') {
    const request = await prisma.collaborationRequest.findUnique({
      where: { id },
      include: {
        fromUser: { include: { profile: { include: { reputation: true } } } },
        toUser: { include: { profile: { include: { reputation: true } } } },
      },
    });
    if (!request) throw new NotFoundException('Collaboration request not found');
    if (request.status !== 'PENDING') {
      throw new BadRequestException('Esta solicitud ya fue respondida');
    }

    let status: CollabStatus;
    if (action === 'cancel') {
      if (request.fromUserId !== userId) throw new ForbiddenException();
      status = 'CANCELLED';
    } else {
      if (request.toUserId !== userId) throw new ForbiddenException();
      status = action === 'accept' ? 'ACCEPTED' : 'DECLINED';
    }

    const updated = await prisma.collaborationRequest.update({
      where: { id },
      data: { status },
    });

    if (action === 'accept' && request.fromUser.profile) {
      await this.socialNotifications.notify(request.fromUserId, {
        type: 'COLLABORATION',
        title: `${request.toUser.profile?.displayName ?? 'Un creativo'} aceptó tu colaboración`,
        body: 'Abre Conexiones para continuar',
        data: {
          username: request.toUser.profile?.username,
          collaborationId: id,
          route: '/collaborations',
        },
      });
      void this.growth.track(userId, GROWTH_EVENTS.first_collaboration_accepted, {
        collaborationId: id,
      });
      void this.growth.track(request.fromUserId, GROWTH_EVENTS.first_collaboration_accepted, {
        collaborationId: id,
      });
    }

    const partner =
      userId === request.toUserId ? request.fromUser.profile : request.toUser.profile;

    return this.mapItem(updated, partner, userId === request.toUserId ? 'received' : 'sent');
  }

  private mapItem(
    r: { id: string; status: CollabStatus; message: string | null; createdAt: Date },
    profile: Parameters<typeof toProfileSummary>[0] | null | undefined,
    direction: 'received' | 'sent',
  ) {
    return {
      id: r.id,
      status: r.status,
      message: r.message,
      createdAt: r.createdAt.toISOString(),
      direction,
      partner: profile ? toProfileSummary(profile) : null,
    };
  }
}
