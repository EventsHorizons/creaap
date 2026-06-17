import { Module } from '@nestjs/common';
import { RecommendationService } from './recommendation.service';
import { TasteProfileService } from './taste-profile.service';
import { ScoringService } from './scoring.service';
import { TrustModule } from '../trust/trust.module';

@Module({
  imports: [TrustModule],
  providers: [RecommendationService, TasteProfileService, ScoringService],
  exports: [RecommendationService, TasteProfileService, ScoringService],
})
export class RecommendationsModule {}
