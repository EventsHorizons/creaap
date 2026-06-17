import { Controller, Get, Put, Body, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ProfilesService } from './profiles.service';
import { UpdateProfileDto, OnboardingDto } from './dto/profile.dto';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';

@Controller('profiles')
export class ProfilesController {
  constructor(private profiles: ProfilesService) {}

  @Get('me')
  @UseGuards(AuthGuard('jwt'))
  getMe(@CurrentUser() user: JwtPayload) {
    return this.profiles.getMe(user.sub);
  }

  @Put('me')
  @UseGuards(AuthGuard('jwt'))
  updateMe(@CurrentUser() user: JwtPayload, @Body() dto: UpdateProfileDto) {
    return this.profiles.update(user.sub, dto);
  }

  @Put('me/onboarding')
  @UseGuards(AuthGuard('jwt'))
  completeOnboarding(@CurrentUser() user: JwtPayload, @Body() dto: OnboardingDto) {
    return this.profiles.completeOnboarding(user.sub, dto);
  }

  @Get('public/featured')
  getFeatured() {
    return this.profiles.getFeaturedPublic(8);
  }

  @Get('public/:username')
  getPublic(@Param('username') username: string) {
    return this.profiles.getByUsername(username);
  }

  @Get(':username')
  @UseGuards(AuthGuard('jwt'))
  getByUsername(@Param('username') username: string, @CurrentUser() user: JwtPayload) {
    return this.profiles.getByUsername(username, user.sub);
  }
}
