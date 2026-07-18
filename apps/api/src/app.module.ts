import { Module } from '@nestjs/common';

import { ConfigModule } from '@nestjs/config';

import { APP_GUARD } from '@nestjs/core';

import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';

import { ServeStaticModule } from '@nestjs/serve-static';

import { join } from 'path';

import { PrismaModule } from './prisma/prisma.module';

import { AuthModule } from './modules/auth/auth.module';

import { ProfilesModule } from './modules/profiles/profiles.module';

import { DiscoveryModule } from './modules/discovery/discovery.module';

import { SwipesModule } from './modules/swipes/swipes.module';

import { FeedModule } from './modules/feed/feed.module';

import { CollectionsModule } from './modules/collections/collections.module';

import { MatchesModule } from './modules/matches/matches.module';

import { ChatModule } from './modules/chat/chat.module';

import { HealthModule } from './modules/health/health.module';

import { MediaModule } from './modules/media/media.module';

import { NotificationsModule } from './modules/notifications/notifications.module';

import { ModerationModule } from './modules/moderation/moderation.module';

import { AdminModule } from './modules/admin/admin.module';

import { OpportunitiesModule } from './modules/opportunities/opportunities.module';

import { SearchModule } from './modules/search/search.module';

import { RetentionModule } from './modules/retention/retention.module';

import { InteractionsModule } from './modules/interactions/interactions.module';

import { SocialModule } from './modules/social/social.module';

import { CollaborationsModule } from './modules/collaborations/collaborations.module';

import { TrustModule } from './modules/trust/trust.module';

import { EmailModule } from './modules/email/email.module';

import { SupabaseModule } from './modules/supabase/supabase.module';

import { CreativeIdentityModule } from './modules/creative-identity/creative-identity.module';

import { GrowthModule } from './modules/growth/growth.module';

import { MonetizationModule } from './modules/monetization/monetization.module';

import { EntitlementsModule } from './modules/entitlements/entitlements.module';

import { BillingModule } from './modules/billing/billing.module';

import { AdsModule } from './modules/ads/ads.module';

import { PremiumAnalyticsModule } from './modules/premium-analytics/premium-analytics.module';

import { PlusModule } from './modules/plus/plus.module';

@Module({

  imports: [

    ConfigModule.forRoot({ isGlobal: true }),

    EmailModule,

    SupabaseModule,

    ThrottlerModule.forRoot([{ ttl: 60000, limit: 120 }]),

    ServeStaticModule.forRoot({

      rootPath: join(process.cwd(), process.env.UPLOAD_DIR ?? 'uploads'),

      serveRoot: '/uploads',

    }),

    PrismaModule,

    AuthModule,

    ProfilesModule,

    CreativeIdentityModule,

    DiscoveryModule,

    SwipesModule,

    FeedModule,

    CollectionsModule,

    InteractionsModule,

    SocialModule,

    TrustModule,

    MatchesModule,

    ChatModule,

    HealthModule,

    MediaModule,

    NotificationsModule,

    ModerationModule,

    AdminModule,

    OpportunitiesModule,

    SearchModule,

    RetentionModule,

    CollaborationsModule,

    GrowthModule,

    EntitlementsModule,

    MonetizationModule,

    BillingModule,

    AdsModule,

    PremiumAnalyticsModule,

    PlusModule,

  ],

  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],

})

export class AppModule {}

