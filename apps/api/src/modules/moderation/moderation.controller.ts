import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Throttle } from '@nestjs/throttler';
import { ModerationService } from './moderation.service';
import { CreateReportDto } from './dto/report.dto';
import { AdminGuard } from '../../common/guards/admin.guard';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';

@Controller('reports')
export class ModerationController {
  constructor(private moderation: ModerationService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  create(@CurrentUser() user: JwtPayload, @Body() dto: CreateReportDto) {
    return this.moderation.createReport(user.sub, dto);
  }

  @Get()
  @UseGuards(AdminGuard)
  list(@Query('status') status?: string) {
    return this.moderation.listReports(status);
  }

  @Patch(':id/review')
  @UseGuards(AdminGuard)
  review(@Param('id') id: string) {
    return this.moderation.reviewReport(id);
  }

  @Patch(':id/resolve')
  @UseGuards(AdminGuard)
  resolve(@Param('id') id: string, @Body('status') status: 'RESOLVED' | 'DISMISSED') {
    return this.moderation.resolveReport(id, status);
  }
}
