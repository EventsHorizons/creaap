import { Controller, Get, Post, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CollectionsService } from './collections.service';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';

@Controller('collections')
@UseGuards(AuthGuard('jwt'))
export class CollectionsController {
  constructor(private collections: CollectionsService) {}

  @Get()
  list(@CurrentUser() user: JwtPayload) {
    return this.collections.list(user.sub);
  }

  @Get(':id')
  getById(@CurrentUser() user: JwtPayload, @Param('id') id: string) {
    return this.collections.getById(user.sub, id);
  }

  @Post(':id/items')
  addItem(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
    @Body() body: { postId?: string; profileId?: string; mediaUrl?: string; note?: string },
  ) {
    return this.collections.addItem(user.sub, id, body);
  }

  @Delete('items')
  removeItem(
    @CurrentUser() user: JwtPayload,
    @Body() body: { profileId?: string; postId?: string },
  ) {
    return this.collections.removeItemByTarget(user.sub, body);
  }
}
