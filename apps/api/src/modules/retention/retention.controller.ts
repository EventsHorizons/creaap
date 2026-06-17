import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RetentionService } from './retention.service';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';

@Controller('retention')
@UseGuards(AuthGuard('jwt'))
export class RetentionController {
  constructor(private retention: RetentionService) {}

  @Post('check-in')
  checkIn(@CurrentUser() user: JwtPayload) {
    return this.retention.checkIn(user.sub);
  }

  @Get('home')
  getHome(@CurrentUser() user: JwtPayload) {
    return this.retention.getHome(user.sub);
  }
}
