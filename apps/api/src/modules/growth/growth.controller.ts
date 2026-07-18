import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { IsIn, IsObject, IsOptional } from 'class-validator';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import { GROWTH_EVENTS, type GrowthEventName } from './growth.events';
import { GrowthService } from './growth.service';

class TrackGrowthEventDto {
  @IsIn(Object.values(GROWTH_EVENTS))
  event!: GrowthEventName;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;
}

@Controller('growth')
@UseGuards(AuthGuard('jwt'))
export class GrowthController {
  constructor(private readonly growth: GrowthService) {}

  @Get('progress')
  getProgress(@CurrentUser() user: JwtPayload) {
    return this.growth.getProgress(user.sub);
  }

  @Get('digest')
  getDigest(@CurrentUser() user: JwtPayload) {
    return this.growth.getDigest(user.sub);
  }

  /** Client-side lifecycle (digest open, re-engagement CTA). Privacy: no PII in metadata. */
  @Post('events')
  async track(@CurrentUser() user: JwtPayload, @Body() dto: TrackGrowthEventDto) {
    const allowedClient: GrowthEventName[] = [
      GROWTH_EVENTS.digest_opened,
      GROWTH_EVENTS.digest_cta_clicked,
      GROWTH_EVENTS.reengagement_clicked,
      GROWTH_EVENTS.profile_progress_viewed,
      GROWTH_EVENTS.notification_opened,
      GROWTH_EVENTS.premium_visited,
      GROWTH_EVENTS.premium_converted,
    ];
    if (!allowedClient.includes(dto.event)) {
      return { ok: false, reason: 'event_not_client_allowed' };
    }
    await this.growth.track(user.sub, dto.event, dto.metadata ?? {});
    return { ok: true };
  }
}
