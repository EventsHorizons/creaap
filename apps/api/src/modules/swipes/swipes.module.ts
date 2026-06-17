import { Module } from '@nestjs/common';

import { SwipesService } from './swipes.service';

import { SwipesController } from './swipes.controller';

import { RecommendationsModule } from '../recommendations/recommendations.module';



@Module({

  imports: [RecommendationsModule],

  controllers: [SwipesController],

  providers: [SwipesService],

})

export class SwipesModule {}

