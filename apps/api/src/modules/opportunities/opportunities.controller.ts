import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { OpportunitiesService } from './opportunities.service';

@Controller('opportunities')
export class OpportunitiesController {
  constructor(private opportunities: OpportunitiesService) {}

  @Get()
  @UseGuards(AuthGuard('jwt'))
  list() {
    return this.opportunities.list();
  }

  @Get('public')
  listPublic() {
    return this.opportunities.list();
  }
}
