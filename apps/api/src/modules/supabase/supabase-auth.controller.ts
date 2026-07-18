import { Body, Controller, Get, Headers, Post } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { SupabaseSyncService, type SupabaseSyncDto } from './supabase-sync.service';
import { SupabaseAuthService } from './supabase-auth.service';
import { SupabaseRegisterService } from './supabase-register.service';
import { SupabaseLoginService } from './supabase-login.service';
import { SupabaseOtpService } from './supabase-otp.service';
import { ConfirmEmailDto } from './dto/confirm-email.dto';
import { PrepareLoginDto } from './dto/prepare-login.dto';
import { SupabaseLoginDto } from './dto/supabase-login.dto';
import { SendOtpDto, VerifyOtpDto } from './dto/otp.dto';
import { SupabaseEmailActionDto, SupabaseRegisterDto } from './dto/supabase-register.dto';

@Controller('auth/supabase')
export class SupabaseAuthController {
  constructor(
    private readonly syncService: SupabaseSyncService,
    private readonly supabaseAuth: SupabaseAuthService,
    private readonly registerService: SupabaseRegisterService,
    private readonly loginService: SupabaseLoginService,
    private readonly otpService: SupabaseOtpService,
  ) {}

  @Get('status')
  async status() {
    const enabled = this.supabaseAuth.isEnabled();
    const reachable = enabled ? await this.supabaseAuth.probeAuthReachable() : false;
    return { enabled, reachable };
  }

  /** Login via API — auto-confirms email, returns Supabase session tokens. */
  @Post('login')
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  login(@Body() dto: SupabaseLoginDto) {
    return this.loginService.login(dto.email, dto.password);
  }

  @Post('register')
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  register(@Body() dto: SupabaseRegisterDto) {
    return this.registerService.register(dto);
  }

  @Post('send-otp')
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  sendOtp(@Body() body: SendOtpDto) {
    return this.otpService.sendOtp(body.email);
  }

  @Post('verify-otp')
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  verifyOtp(@Body() body: VerifyOtpDto) {
    return this.otpService.verifyOtp(body.email, body.code);
  }

  @Post('resend-confirmation')
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  resendConfirmation(@Body() body: SupabaseEmailActionDto) {
    return this.otpService.sendOtp(body.email);
  }

  @Post('forgot-password')
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  forgotPassword(@Body() body: SupabaseEmailActionDto) {
    return this.registerService.forgotPassword(body.email, body.redirectTo);
  }

  @Post('confirm-email')
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  confirmEmail(@Body() body: ConfirmEmailDto) {
    return this.registerService.confirmEmail(body.email, body.password);
  }

  /** Demo @creaap.app accounts only */
  @Post('prepare-login')
  @Throttle({ default: { limit: 30, ttl: 60_000 } })
  prepareLogin(@Body() body: PrepareLoginDto) {
    return this.registerService.prepareLogin(body.email, body.password);
  }

  @Post('sync')
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  syncSession(@Headers('authorization') authorization: string, @Body() body: SupabaseSyncDto) {
    return this.syncService.syncFromBearerToken(authorization, body);
  }
}
