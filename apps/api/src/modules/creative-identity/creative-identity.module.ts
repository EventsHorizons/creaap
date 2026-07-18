import { Module } from '@nestjs/common';
import { RecommendationsModule } from '../recommendations/recommendations.module';
import { GrowthModule } from '../growth/growth.module';
import { CreativeIdentityService } from './creative-identity.service';
import { CreativeIdentityController } from './creative-identity.controller';
import { AsiService } from './asi.service';

@Module({
  imports: [RecommendationsModule, GrowthModule],
  controllers: [CreativeIdentityController],
  providers: [CreativeIdentityService, AsiService],
  exports: [CreativeIdentityService, AsiService],
})
export class CreativeIdentityModule {}
