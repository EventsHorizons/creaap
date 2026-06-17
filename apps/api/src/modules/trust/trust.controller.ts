import { Controller, Delete, Get, Param, Post, Body, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Throttle } from '@nestjs/throttler';
import { TrustService } from './trust.service';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import { RequestVerificationDto } from './dto/trust.dto';

@Controller('trust')
@UseGuards(AuthGuard('jwt'))
export class TrustController {
  constructor(private trust: TrustService) {}

  @Get('blocks')
  listBlocks(@CurrentUser() user: JwtPayload) {
    return this.trust.listBlocked(user.sub);
  }

  @Post('blocks/:userId')
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  block(@CurrentUser() user: JwtPayload, @Param('userId') userId: string) {
    return this.trust.blockUser(user.sub, userId);
  }

  @Delete('blocks/:userId')
  unblock(@CurrentUser() user: JwtPayload, @Param('userId') userId: string) {
    return this.trust.unblockUser(user.sub, userId);
  }

  @Get('verification')
  verificationStatus(@CurrentUser() user: JwtPayload) {
    return this.trust.getVerificationStatus(user.sub);
  }

  @Post('verification')
  @Throttle({ default: { limit: 3, ttl: 86400000 } })
  requestVerification(@CurrentUser() user: JwtPayload, @Body() dto: RequestVerificationDto) {
    return this.trust.requestVerification(user.sub, dto.message);
  }
}
