import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { SocialService } from './social.service';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';

@Controller('social')
@UseGuards(AuthGuard('jwt'))
export class SocialController {
  constructor(private social: SocialService) {}

  @Get('activity')
  activity(@CurrentUser() user: JwtPayload, @Query('limit') limit?: string) {
    return this.social.getActivityFeed(user.sub, limit ? parseInt(limit, 10) : 40);
  }

  @Get('profiles/:username/followers')
  followers(
    @Param('username') username: string,
    @Query('limit') limit?: string,
    @Query('cursor') cursor?: string,
  ) {
    return this.social.getFollowers(username, limit ? parseInt(limit, 10) : 30, cursor);
  }

  @Get('profiles/:username/following')
  following(
    @Param('username') username: string,
    @Query('limit') limit?: string,
    @Query('cursor') cursor?: string,
  ) {
    return this.social.getFollowing(username, limit ? parseInt(limit, 10) : 30, cursor);
  }

  @Get('profiles/:username/collaborations')
  collaborations(@Param('username') username: string, @Query('limit') limit?: string) {
    return this.social.getCollaborations(username, limit ? parseInt(limit, 10) : 30);
  }

  @Get('posts/:postId/comments')
  comments(
    @Param('postId') postId: string,
    @Query('limit') limit?: string,
    @Query('cursor') cursor?: string,
  ) {
    return this.social.getPostComments(postId, limit ? parseInt(limit, 10) : 30, cursor);
  }

  @Post('posts/:postId/comments')
  addComment(
    @CurrentUser() user: JwtPayload,
    @Param('postId') postId: string,
    @Body('body') body: string,
  ) {
    return this.social.addComment(user.sub, postId, body);
  }
}
