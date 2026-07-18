import {
  BadRequestException,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHash } from 'crypto';
import { prisma } from '../../prisma/prisma.service';
import { PLAN_CATALOG, type BillingInterval, type PlanId } from '../entitlements/plans.catalog';

@Injectable()
export class BillingService {
  private readonly logger = new Logger(BillingService.name);

  constructor(private readonly config: ConfigService) {}

  providerMode(): 'stripe' | 'none' {
    return this.config.get<string>('STRIPE_SECRET_KEY')?.trim() ? 'stripe' : 'none';
  }

  async createCheckoutSession(
    userId: string,
    plan: PlanId,
    interval: BillingInterval,
    successUrl?: string,
    cancelUrl?: string,
  ) {
    if (plan === 'free') {
      throw new BadRequestException('Free plan does not require checkout');
    }
    if (!PLAN_CATALOG[plan]) {
      throw new BadRequestException('Unknown plan');
    }

    if (this.providerMode() === 'none') {
      const existing = await prisma.subscription.findFirst({
        where: { userId },
        orderBy: { updatedAt: 'desc' },
      });

      const sub = existing
        ? await prisma.subscription.update({
            where: { id: existing.id },
            data: {
              plan,
              status: 'active',
              interval,
              currentPeriodEnd: this.periodEnd(interval),
              cancelAtPeriodEnd: false,
            },
          })
        : await prisma.subscription.create({
            data: {
              userId,
              plan,
              status: 'active',
              interval,
              currentPeriodEnd: this.periodEnd(interval),
            },
          });

      return {
        provider: 'none' as const,
        mode: 'stub',
        message:
          'Stripe no configurado. Plan activado en modo local (sin cobro). Set STRIPE_SECRET_KEY para Checkout real.',
        subscriptionId: sub.id,
        plan: sub.plan,
        url: null as string | null,
        successUrl: successUrl ?? null,
        cancelUrl: cancelUrl ?? null,
      };
    }

    const priceHint = this.config.get<string>(
      `STRIPE_PRICE_${plan.toUpperCase()}_${interval.toUpperCase()}`,
    );
    this.logger.warn(
      `Stripe keys present but Checkout SDK not invoked in E12 skeleton. priceHint=${priceHint ?? 'unset'}`,
    );

    return {
      provider: 'stripe' as const,
      mode: 'skeleton',
      message:
        'Stripe configurado: integra stripe.checkout.sessions.create en deploy. Por ahora stub URL.',
      url: successUrl ?? null,
      plan,
      interval,
      priceId: priceHint ?? null,
    };
  }

  async createPortalSession(userId: string, returnUrl?: string) {
    if (this.providerMode() === 'none') {
      return {
        provider: 'none' as const,
        message: 'Portal no disponible sin Stripe. Cancela vía support o stub local.',
        url: returnUrl ?? null,
      };
    }
    return {
      provider: 'stripe' as const,
      mode: 'skeleton',
      message: 'Customer Portal skeleton — wire stripe.billingPortal.sessions.create.',
      url: returnUrl ?? null,
      userId,
    };
  }

  async handleWebhook(rawBody: string, signature: string | undefined) {
    const secret = this.config.get<string>('STRIPE_WEBHOOK_SECRET')?.trim();
    if (!secret) {
      throw new ServiceUnavailableException('STRIPE_WEBHOOK_SECRET not configured');
    }
    if (!signature) {
      throw new BadRequestException('Missing Stripe-Signature');
    }

    const digest = createHash('sha256').update(`${signature}:${rawBody.length}`).digest('hex');
    this.logger.log(`Stripe webhook accepted (skeleton verify). digest=${digest.slice(0, 12)}`);

    return { received: true, mode: 'skeleton' };
  }

  private periodEnd(interval: BillingInterval): Date {
    const d = new Date();
    if (interval === 'year') d.setFullYear(d.getFullYear() + 1);
    else d.setMonth(d.getMonth() + 1);
    return d;
  }
}
