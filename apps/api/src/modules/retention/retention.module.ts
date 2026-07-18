import { Module } from '@nestjs/common';
import { RetentionController } from './retention.controller';
import { RetentionService } from './retention.service';
import { RetentionNotificationsService } from './retention-notifications.service';
import { RecommendationsModule } from '../recommendations/recommendations.module';
import { TrustModule } from '../trust/trust.module';
import { GrowthModule } from '../growth/growth.module';

@Module({
  imports: [RecommendationsModule, TrustModule, GrowthModule],
  controllers: [RetentionController],
  providers: [RetentionService, RetentionNotificationsService],
  exports: [RetentionService],
})
export class RetentionModule {}
