import { Module } from '@nestjs/common';

import { FeedService } from './feed.service';

import { FeedController } from './feed.controller';

import { RecommendationsModule } from '../recommendations/recommendations.module';

import { TrustModule } from '../trust/trust.module';



@Module({

  imports: [RecommendationsModule, TrustModule],

  controllers: [FeedController],

  providers: [FeedService],

})

export class FeedModule {}

