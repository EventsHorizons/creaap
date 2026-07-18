import { Module } from '@nestjs/common';
import { EntitlementsModule } from '../entitlements/entitlements.module';
import { MonetizationController } from './monetization.controller';

@Module({
  imports: [EntitlementsModule],
  controllers: [MonetizationController],
})
export class MonetizationModule {}
