import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import { SearchService } from './search.service';
import { SearchQueryDto } from './dto/search.dto';

function normalizeArray(value?: string | string[]) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

@Controller('search')
@UseGuards(AuthGuard('jwt'))
export class SearchController {
  constructor(private search: SearchService) {}

  @Get('autocomplete')
  autocomplete(@CurrentUser() user: JwtPayload, @Query('q') q?: string) {
    return this.search.autocomplete(q ?? '', user.sub);
  }

  @Get()
  searchAll(@CurrentUser() user: JwtPayload, @Query() query: SearchQueryDto) {
    const disciplines = normalizeArray(query.disciplines);
    return this.search.search({ ...query, disciplines }, user.sub);
  }
}
