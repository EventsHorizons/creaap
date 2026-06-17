import { Module } from '@nestjs/common';
import { TrustService } from './trust.service';
import { TrustController } from './trust.controller';
import { BlockEnforcementService } from './block-enforcement.service';

@Module({
  controllers: [TrustController],
  providers: [TrustService, BlockEnforcementService],
  exports: [TrustService, BlockEnforcementService],
})
export class TrustModule {}
