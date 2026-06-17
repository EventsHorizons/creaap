import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { MatchesService } from './matches.service';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';

@Controller('matches')
@UseGuards(AuthGuard('jwt'))
export class MatchesController {
  constructor(private matches: MatchesService) {}

  @Get()
  list(@CurrentUser() user: JwtPayload) {
    return this.matches.list(user.sub);
  }
}
