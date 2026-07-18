import { Module } from '@nestjs/common';
import { EntitlementsModule } from '../entitlements/entitlements.module';
import { PremiumAnalyticsController } from './premium-analytics.controller';
import { PremiumAnalyticsService } from './premium-analytics.service';

@Module({
  imports: [EntitlementsModule],
  controllers: [PremiumAnalyticsController],
  providers: [PremiumAnalyticsService],
})
export class PremiumAnalyticsModule {}
