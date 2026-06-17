import { Module } from '@nestjs/common';
import { SearchController } from './search.controller';
import { SearchService } from './search.service';
import { RecommendationsModule } from '../recommendations/recommendations.module';
import { TrustModule } from '../trust/trust.module';

@Module({
  imports: [RecommendationsModule, TrustModule],
  controllers: [SearchController],
  providers: [SearchService],
})
export class SearchModule {}