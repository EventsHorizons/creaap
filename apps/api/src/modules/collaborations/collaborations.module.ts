import { Module } from '@nestjs/common';
import { CollaborationsController } from './collaborations.controller';
import { CollaborationsService } from './collaborations.service';
import { SocialModule } from '../social/social.module';
import { GrowthModule } from '../growth/growth.module';

@Module({
  imports: [SocialModule, GrowthModule],
  controllers: [CollaborationsController],
  providers: [CollaborationsService],
  exports: [CollaborationsService],
})
export class CollaborationsModule {}
