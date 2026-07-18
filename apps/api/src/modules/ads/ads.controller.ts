import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { IsInt, IsOptional, Max, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import { AdsService } from './ads.service';

class FeedSlotsQuery {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(10_000)
  after?: number;
}

@Controller('ads')
export class AdsController {
  constructor(private readonly ads: AdsService) {}

  @Get('feed-slots')
  @UseGuards(AuthGuard('jwt'))
  feedSlots(@CurrentUser() user: JwtPayload, @Query() query: FeedSlotsQuery) {
    return this.ads.feedSlots(user.sub, query.after ?? 0);
  }
}
