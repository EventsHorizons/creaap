import { Injectable } from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';
import {
  DEFERRED_ENTITLEMENTS,
  PLAN_CATALOG,
  type BillingInterval,
  type PlanId,
} from './plans.catalog';

export interface ResolvedEntitlements {
  plan: PlanId;
  status: string;
  interval: BillingInterval;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  entitlements: string[];
  deferredEntitlements: string[];
  provider: 'none' | 'stripe' | 'local';
}

@Injectable()
export class EntitlementsService {
  async resolve(userId: string): Promise<ResolvedEntitlements> {
    const sub = await prisma.subscription.findFirst({
      where: { userId, status: { in: ['active', 'trialing'] } },
      orderBy: { updatedAt: 'desc' },
    });

    const plan = this.normalizePlan(sub?.plan);
    const catalog = PLAN_CATALOG[plan];
    const base = new Set(catalog.entitlements);

    const overrides = await prisma.entitlementOverride.findMany({
      where: {
        userId,
        OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }],
      },
    });
    for (const o of overrides) {
      if (o.enabled) base.add(o.key);
      else base.delete(o.key);
    }

    const active: string[] = [];
    const deferred: string[] = [];
    for (const key of base) {
      if (DEFERRED_ENTITLEMENTS.has(key)) deferred.push(key);
      else active.push(key);
    }

    return {
      plan,
      status: sub?.status ?? 'active',
      interval: (sub?.interval as BillingInterval) ?? 'month',
      currentPeriodEnd: sub?.currentPeriodEnd?.toISOString() ?? null,
      cancelAtPeriodEnd: sub?.cancelAtPeriodEnd ?? false,
      entitlements: active.sort(),
      deferredEntitlements: deferred.sort(),
      provider: sub?.stripeSubscriptionId ? 'stripe' : sub ? 'local' : 'none',
    };
  }

  has(resolved: ResolvedEntitlements, key: string): boolean {
    return resolved.entitlements.includes(key);
  }

  private normalizePlan(plan?: string | null): PlanId {
    if (plan === 'pro' || plan === 'studio' || plan === 'business') return plan;
    return 'free';
  }
}
