import { Module } from '@nestjs/common';
import { InteractionsService } from './interactions.service';
import { InteractionsController } from './interactions.controller';
import { RecommendationsModule } from '../recommendations/recommendations.module';
import { SocialModule } from '../social/social.module';
import { TrustModule } from '../trust/trust.module';
import { GrowthModule } from '../growth/growth.module';

@Module({
  imports: [RecommendationsModule, SocialModule, TrustModule, GrowthModule],
  controllers: [InteractionsController],
  providers: [InteractionsService],
  exports: [InteractionsService],
})
export class InteractionsModule {}
