import { ForbiddenException, Injectable } from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';
import { resolveSceluFeatures } from '../../config/scelu.config';
import { EntitlementsService } from '../entitlements/entitlements.service';

@Injectable()
export class PremiumAnalyticsService {
  constructor(private readonly entitlements: EntitlementsService) {}

  async getMine(userId: string) {
    const features = resolveSceluFeatures();
    if (!features.premiumAnalytics) {
      return {
        enabled: false,
        reason: 'premiumAnalytics_flag_off',
        preview: true,
        metrics: this.emptyMetrics(),
        upgradeHint: 'Activa SCELU_PREMIUM_ANALYTICS o pasa a Pro para Analytics Studio.',
      };
    }

    const resolved = await this.entitlements.resolve(userId);
    const entitled =
      this.entitlements.has(resolved, 'analytics.studio') || resolved.plan !== 'free';

    if (!entitled) {
      return {
        enabled: true,
        preview: true,
        plan: resolved.plan,
        metrics: await this.computeMetrics(userId, true),
        upgradeHint: 'Pro desbloquea histórico completo y embudos de conversión.',
      };
    }

    return {
      enabled: true,
      preview: false,
      plan: resolved.plan,
      metrics: await this.computeMetrics(userId, false),
      upgradeHint: null as string | null,
    };
  }

  assertOwner(requestUserId: string, resourceOwnerId: string) {
    if (requestUserId !== resourceOwnerId) {
      throw new ForbiddenException('Analytics only available to the profile owner');
    }
  }

  private emptyMetrics() {
    return {
      windowDays: 0,
      profileVisits30d: 0,
      saves30d: 0,
      follows30d: 0,
      collabRequests30d: 0,
      collabAccepted30d: 0,
      posts30d: 0,
      funnel: {
        visitToSave: null as number | null,
        saveToCollab: null as number | null,
      },
    };
  }

  private async computeMetrics(userId: string, preview: boolean) {
    const windowDays = preview ? 7 : 30;
    const since = new Date();
    since.setDate(since.getDate() - windowDays);

    const [saves, follows, collabOut, collabAccepted, posts, growthVisits] =
      await Promise.all([
        prisma.save.count({ where: { userId, createdAt: { gte: since } } }),
        prisma.follow.count({
          where: { followerId: userId, createdAt: { gte: since } },
        }),
        prisma.collaborationRequest.count({
          where: { fromUserId: userId, createdAt: { gte: since } },
        }),
        prisma.collaborationRequest.count({
          where: {
            OR: [{ fromUserId: userId }, { toUserId: userId }],
            status: 'ACCEPTED',
            updatedAt: { gte: since },
          },
        }),
        prisma.post.count({ where: { authorId: userId, createdAt: { gte: since } } }),
        prisma.recommendationEvent.count({
          where: {
            userId,
            eventType: { in: ['premium_visited', 'profile_progress_viewed'] },
            createdAt: { gte: since },
          },
        }),
      ]);

    const profileVisits30d = growthVisits;
    const visitToSave =
      profileVisits30d > 0 ? Math.min(1, saves / profileVisits30d) : null;
    const saveToCollab = saves > 0 ? Math.min(1, collabOut / saves) : null;

    return {
      windowDays,
      profileVisits30d,
      saves30d: saves,
      follows30d: follows,
      collabRequests30d: collabOut,
      collabAccepted30d: collabAccepted,
      posts30d: posts,
      funnel: { visitToSave, saveToCollab },
    };
  }
}
