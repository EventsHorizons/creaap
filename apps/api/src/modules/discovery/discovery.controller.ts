import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';

import { AuthGuard } from '@nestjs/passport';

import { DiscoveryService } from './discovery.service';

import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';

import { DiscoveryImpressionDto } from './dto/impression.dto';



@Controller('discovery')

@UseGuards(AuthGuard('jwt'))

export class DiscoveryController {

  constructor(private discovery: DiscoveryService) {}



  @Get('queue')

  getQueue(@CurrentUser() user: JwtPayload, @Query('limit') limit?: string) {

    return this.discovery.getQueue(user.sub, limit ? parseInt(limit, 10) : 10);

  }



  @Post('impression')

  trackImpression(@CurrentUser() user: JwtPayload, @Body() dto: DiscoveryImpressionDto) {

    return this.discovery.trackImpression(user.sub, dto.profileId, dto.dwellMs);

  }

}

