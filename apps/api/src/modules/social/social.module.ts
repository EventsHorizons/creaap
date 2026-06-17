import { Module } from '@nestjs/common';
import { SocialService } from './social.service';
import { SocialController } from './social.controller';
import { SocialNotificationsService } from './social-notifications.service';

@Module({
  controllers: [SocialController],
  providers: [SocialService, SocialNotificationsService],
  exports: [SocialNotificationsService],
})
export class SocialModule {}
