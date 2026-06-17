import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { prisma } from '../../prisma/prisma.service';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import { toProfileSummary } from '../../common/utils/profile.mapper';

@Controller('auth')
export class AuthMeController {
  @Get('me')
  @UseGuards(AuthGuard('jwt'))
  async me(@CurrentUser() user: JwtPayload) {
    const dbUser = await prisma.user.findUnique({
      where: { id: user.sub },
      include: { profile: { include: { reputation: true } } },
    });
    return {
      id: user.sub,
      email: user.email,
      onboardingCompleted: dbUser?.onboardingCompleted ?? false,
      profile: dbUser?.profile ? toProfileSummary(dbUser.profile) : null,
    };
  }
}
