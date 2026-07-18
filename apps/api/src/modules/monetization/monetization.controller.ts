import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import { EntitlementsService } from '../entitlements/entitlements.service';
import { PLAN_CATALOG } from '../entitlements/plans.catalog';

@Controller('monetization')
export class MonetizationController {
  constructor(private readonly entitlements: EntitlementsService) {}

  @Get('plans')
  listPlans() {
    return {
      currency: 'USD',
      plans: Object.values(PLAN_CATALOG).map((p) => ({
        id: p.id,
        name: p.name,
        monthlyUsd: p.monthlyUsd,
        yearlyUsd: p.yearlyUsd,
        audience: p.audience,
        entitlements: p.entitlements,
      })),
      notes: [
        'Free NSM loops never gated.',
        'Premium sells tools, not reach or reputation.',
        'Ads only on free (flag feedNativeSponsored).',
      ],
    };
  }

  @Get('me')
  @UseGuards(AuthGuard('jwt'))
  async me(@CurrentUser() user: JwtPayload) {
    return this.entitlements.resolve(user.sub);
  }
}
