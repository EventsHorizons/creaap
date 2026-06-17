import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { SwipesService } from './swipes.service';
import { CreateSwipeDto } from './dto/swipe.dto';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';

@Controller('swipes')
@UseGuards(AuthGuard('jwt'))
export class SwipesController {
  constructor(private swipes: SwipesService) {}

  @Post()
  create(@CurrentUser() user: JwtPayload, @Body() dto: CreateSwipeDto) {
    return this.swipes.create(user.sub, dto);
  }
}
