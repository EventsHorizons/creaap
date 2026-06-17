import { Controller, Get, Patch, Body, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CollaborationsService } from './collaborations.service';
import { RespondCollaborationDto } from './dto/respond-collaboration.dto';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';

@Controller('collaborations')
@UseGuards(AuthGuard('jwt'))
export class CollaborationsController {
  constructor(private collaborations: CollaborationsService) {}

  @Get('inbox')
  inbox(@CurrentUser() user: JwtPayload) {
    return this.collaborations.getInbox(user.sub);
  }

  @Patch(':id')
  respond(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
    @Body() dto: RespondCollaborationDto,
  ) {
    return this.collaborations.respond(user.sub, id, dto.action);
  }
}
