import { Controller, Delete, Param, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { InteractionsService } from './interactions.service';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';

@Controller('interactions')
@UseGuards(AuthGuard('jwt'))
export class InteractionsController {
  constructor(private interactions: InteractionsService) {}

  @Post('profiles/:profileId/follow')
  followProfile(@CurrentUser() user: JwtPayload, @Param('profileId') profileId: string) {
    return this.interactions.followProfile(user.sub, profileId);
  }

  @Delete('profiles/:profileId/follow')
  unfollowProfile(@CurrentUser() user: JwtPayload, @Param('profileId') profileId: string) {
    return this.interactions.unfollowProfile(user.sub, profileId);
  }

  @Post('posts/:postId/like')
  likePost(@CurrentUser() user: JwtPayload, @Param('postId') postId: string) {
    return this.interactions.likePost(user.sub, postId);
  }

  @Delete('posts/:postId/like')
  unlikePost(@CurrentUser() user: JwtPayload, @Param('postId') postId: string) {
    return this.interactions.unlikePost(user.sub, postId);
  }

  @Post('users/:userId/collaborate')
  trackCollaboration(@CurrentUser() user: JwtPayload, @Param('userId') userId: string) {
    return this.interactions.trackCollaboration(user.sub, userId);
  }
}
