import { Injectable } from '@nestjs/common';

import { RecommendationService } from '../recommendations/recommendation.service';



@Injectable()

export class DiscoveryService {

  constructor(private recommendations: RecommendationService) {}



  async getQueue(userId: string, limit = 10) {

    const data = await this.recommendations.rankDiscoverProfiles(userId, limit);

    return {

      data,

      hasMore: data.length >= limit,

    };

  }



  trackImpression(userId: string, profileId: string, dwellMs: number) {

    return this.recommendations.trackProfileView(userId, profileId, dwellMs);

  }

}

