import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { FeedService } from './feed.service';
import { CreatePostDto, UpdatePostDto } from './dto/feed.dto';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';

@Controller('feed')
@UseGuards(AuthGuard('jwt'))
export class FeedController {
  constructor(private feed: FeedService) {}

  @Get()
  getFeed(
    @CurrentUser() user: JwtPayload,
    @Query('cursor') cursor?: string,
    @Query('limit') limit?: string,
    @Query('q') q?: string,
    @Query('discipline') discipline?: string,
  ) {
    return this.feed.getFeed(
      user.sub,
      cursor,
      limit ? parseInt(limit, 10) : 20,
      q,
      discipline,
    );
  }

  @Post()
  createPost(@CurrentUser() user: JwtPayload, @Body() dto: CreatePostDto) {
    return this.feed.createPost(user.sub, dto);
  }

  @Get('saved')
  getSaved(
    @CurrentUser() user: JwtPayload,
    @Query('limit') limit?: string,
  ) {
    return this.feed.getSavedPosts(user.sub, limit ? parseInt(limit, 10) : 20);
  }

  @Get(':postId')
  getPost(@CurrentUser() user: JwtPayload, @Param('postId') postId: string) {
    return this.feed.getPostById(user.sub, postId);
  }

  @Post(':postId/save')
  savePost(@CurrentUser() user: JwtPayload, @Param('postId') postId: string) {
    return this.feed.savePost(user.sub, postId);
  }

  @Delete(':postId/save')
  unsavePost(@CurrentUser() user: JwtPayload, @Param('postId') postId: string) {
    return this.feed.unsavePost(user.sub, postId);
  }

  @Patch(':postId')
  updatePost(
    @CurrentUser() user: JwtPayload,
    @Param('postId') postId: string,
    @Body() dto: UpdatePostDto,
  ) {
    return this.feed.updatePost(user.sub, postId, dto);
  }

  @Delete(':postId')
  deletePost(@CurrentUser() user: JwtPayload, @Param('postId') postId: string) {
    return this.feed.deletePost(user.sub, postId);
  }
}
