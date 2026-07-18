import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import { CreativeIdentityService } from './creative-identity.service';
import { AsiService } from './asi.service';
import { UpdateCreativeIntentDto } from './dto/creative-intent.dto';
import type { CreativeIntentUpdate } from '@creaap/types';

@Controller('creative-identity')
export class CreativeIdentityController {
  constructor(
    private readonly identity: CreativeIdentityService,
    private readonly asi: AsiService,
  ) {}

  @Get('me')
  @UseGuards(AuthGuard('jwt'))
  getMine(@CurrentUser() user: JwtPayload) {
    return this.identity.getMine(user.sub);
  }

  @Patch('me')
  @UseGuards(AuthGuard('jwt'))
  upsertMine(@CurrentUser() user: JwtPayload, @Body() dto: UpdateCreativeIntentDto) {
    return this.identity.upsertMine(user.sub, (dto.intent ?? {}) as CreativeIntentUpdate);
  }

  /** ASI v1 — explicable; no confundir con affinityScore. Badge UI off. */
  @Get('asi/me')
  @UseGuards(AuthGuard('jwt'))
  getMyAsi(@CurrentUser() user: JwtPayload) {
    return this.asi.getForUser(user.sub);
  }
}
