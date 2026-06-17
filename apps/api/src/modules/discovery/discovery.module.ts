import { Module } from '@nestjs/common';

import { DiscoveryService } from './discovery.service';

import { DiscoveryController } from './discovery.controller';

import { RecommendationsModule } from '../recommendations/recommendations.module';



@Module({

  imports: [RecommendationsModule],

  controllers: [DiscoveryController],

  providers: [DiscoveryService],

})

export class DiscoveryModule {}

