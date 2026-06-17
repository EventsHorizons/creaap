import {
  Controller,
  Get,
  Patch,
  Post,
  Delete,
  Param,
  Query,
  Body,
  UseGuards,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminGuard } from '../../common/guards/admin.guard';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';

@Controller('admin')
@UseGuards(AdminGuard)
export class AdminController {
  constructor(private admin: AdminService) {}

  @Get('me')
  me(@CurrentUser() user: JwtPayload) {
    return this.admin.getMe(user.sub);
  }

  @Get('stats')
  stats() {
    return this.admin.getStats();
  }

  @Get('users')
  users(
    @Query('page') page?: string,
    @Query('q') q?: string,
    @Query('status') status?: string,
    @Query('role') role?: string,
  ) {
    return this.admin.listUsers(page ? parseInt(page, 10) : 1, 20, q, status, role);
  }

  @Get('users/:id')
  userDetail(@Param('id') id: string) {
    return this.admin.getUserDetail(id);
  }

  @Patch('users/:id/status')
  updateUserStatus(
    @Param('id') id: string,
    @Body('status') status: 'ACTIVE' | 'SUSPENDED' | 'BANNED',
  ) {
    return this.admin.updateUserStatus(id, status);
  }

  @Patch('users/:id/role')
  updateRole(@Param('id') id: string, @Body('role') role: 'CREATOR' | 'MODERATOR' | 'ADMIN') {
    return this.admin.updateUserRole(id, role);
  }

  @Get('posts')
  posts(@Query('page') page?: string, @Query('q') q?: string) {
    return this.admin.listPosts(page ? parseInt(page, 10) : 1, 20, q);
  }

  @Patch('posts/:id/hide')
  hidePost(@Param('id') id: string) {
    return this.admin.hidePost(id);
  }

  @Delete('posts/:id')
  deletePost(@Param('id') id: string) {
    return this.admin.deletePost(id);
  }

  @Get('verification-requests')
  verificationRequests(@Query('status') status?: string) {
    return this.admin.listVerificationRequests(status ?? 'PENDING');
  }

  @Patch('profiles/:id/verify')
  verifyProfile(@Param('id') id: string, @Body('verified') verified: boolean) {
    return this.admin.setProfileVerified(id, verified !== false);
  }

  @Patch('verification-requests/:id/reject')
  rejectVerification(@Param('id') id: string) {
    return this.admin.rejectVerification(id);
  }

  @Get('collaborations')
  collaborations(@Query('status') status?: string, @Query('page') page?: string) {
    return this.admin.listCollaborations(status, page ? parseInt(page, 10) : 1);
  }

  @Patch('collaborations/:id/status')
  updateCollaboration(
    @Param('id') id: string,
    @Body('status') status: 'ACCEPTED' | 'DECLINED' | 'CANCELLED',
  ) {
    return this.admin.updateCollaborationStatus(id, status);
  }

  @Get('tags')
  tags(@Query('category') category?: string) {
    return this.admin.listTags(category);
  }

  @Post('tags')
  createTag(@Body() body: { slug: string; name: string; category?: string }) {
    return this.admin.createTag(body);
  }

  @Patch('tags/:id')
  updateTag(
    @Param('id') id: string,
    @Body() body: { name?: string; category?: string; slug?: string },
  ) {
    return this.admin.updateTag(id, body);
  }

  @Delete('tags/:id')
  deleteTag(@Param('id') id: string) {
    return this.admin.deleteTag(id);
  }

  @Get('settings')
  settings() {
    return this.admin.getSettings();
  }

  @Patch('settings')
  updateSettings(@Body() body: Record<string, unknown>) {
    return this.admin.updateSettings(body);
  }

  @Get('notifications')
  notifications(@Query('page') page?: string) {
    return this.admin.listNotifications(page ? parseInt(page, 10) : 1);
  }
}
