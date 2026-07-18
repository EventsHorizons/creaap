import { Body, Controller, Headers, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { IsIn, IsOptional, IsString, IsUrl } from 'class-validator';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import type { BillingInterval, PlanId } from '../entitlements/plans.catalog';
import { BillingService } from './billing.service';

class CheckoutDto {
  @IsIn(['pro', 'studio', 'business'])
  plan!: PlanId;

  @IsIn(['month', 'year'])
  interval!: BillingInterval;

  @IsOptional()
  @IsUrl({ require_tld: false })
  successUrl?: string;

  @IsOptional()
  @IsUrl({ require_tld: false })
  cancelUrl?: string;
}

class PortalDto {
  @IsOptional()
  @IsString()
  returnUrl?: string;
}

@Controller('billing')
export class BillingController {
  constructor(private readonly billing: BillingService) {}

  @Post('checkout-session')
  @UseGuards(AuthGuard('jwt'))
  checkout(@CurrentUser() user: JwtPayload, @Body() dto: CheckoutDto) {
    return this.billing.createCheckoutSession(
      user.sub,
      dto.plan,
      dto.interval,
      dto.successUrl,
      dto.cancelUrl,
    );
  }

  @Post('portal')
  @UseGuards(AuthGuard('jwt'))
  portal(@CurrentUser() user: JwtPayload, @Body() dto: PortalDto) {
    return this.billing.createPortalSession(user.sub, dto.returnUrl);
  }

  /** Stripe webhook — signature verified when STRIPE_WEBHOOK_SECRET set. */
  @Post('webhook')
  webhook(
    @Req() req: { body?: Buffer | string | Record<string, unknown> },
    @Headers('stripe-signature') signature: string | undefined,
    @Body() body: unknown,
  ) {
    const raw =
      typeof req.body === 'string'
        ? req.body
        : Buffer.isBuffer(req.body)
          ? req.body.toString('utf8')
          : JSON.stringify(body ?? {});
    return this.billing.handleWebhook(raw, signature);
  }
}
