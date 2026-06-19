import { Module } from '@nestjs/common';
import { SupabaseAuthService } from './supabase-auth.service';
import { SupabaseSyncService } from './supabase-sync.service';
import { SupabaseRegisterService } from './supabase-register.service';
import { SupabaseLoginService } from './supabase-login.service';
import { SupabaseOtpService } from './supabase-otp.service';
import { SupabaseAuthController } from './supabase-auth.controller';

@Module({
  controllers: [SupabaseAuthController],
  providers: [
    SupabaseAuthService,
    SupabaseSyncService,
    SupabaseRegisterService,
    SupabaseLoginService,
    SupabaseOtpService,
  ],
  exports: [
    SupabaseAuthService,
    SupabaseSyncService,
    SupabaseRegisterService,
    SupabaseLoginService,
    SupabaseOtpService,
  ],
})
export class SupabaseModule {}
