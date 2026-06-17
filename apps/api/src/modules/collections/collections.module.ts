import { Module } from '@nestjs/common';

import { CollectionsService } from './collections.service';

import { CollectionsController } from './collections.controller';

import { RecommendationsModule } from '../recommendations/recommendations.module';



@Module({

  imports: [RecommendationsModule],

  controllers: [CollectionsController],

  providers: [CollectionsService],

})

export class CollectionsModule {}

