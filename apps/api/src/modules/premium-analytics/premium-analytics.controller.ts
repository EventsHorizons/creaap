import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import { PremiumAnalyticsService } from './premium-analytics.service';

@Controller('premium-analytics')
@UseGuards(AuthGuard('jwt'))
export class PremiumAnalyticsController {
  constructor(private readonly analytics: PremiumAnalyticsService) {}

  @Get('me')
  me(@CurrentUser() user: JwtPayload) {
    return this.analytics.getMine(user.sub);
  }
}
