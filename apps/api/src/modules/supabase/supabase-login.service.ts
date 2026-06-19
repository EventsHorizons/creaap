import {
  Injectable,
  Logger,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient } from '@supabase/supabase-js';
import { prisma } from '../../prisma/prisma.service';
import { SupabaseAuthService } from './supabase-auth.service';
import { SupabaseSyncService } from './supabase-sync.service';
import type { UserSummary } from '@creaap/types';
import { toUserSummary } from '../../common/utils/user.mapper';
import { SupabaseOtpService } from './supabase-otp.service';

@Injectable()
export class SupabaseLoginService {
  private readonly logger = new Logger(SupabaseLoginService.name);

  constructor(
    private readonly supabaseAuth: SupabaseAuthService,
    private readonly syncService: SupabaseSyncService,
    private readonly config: ConfigService,
    private readonly otpService: SupabaseOtpService,
  ) {}

  /**
   * Server-side login: confirms email, signs in with Supabase, syncs Prisma user.
   * Mobile stores returned tokens — no dependency on client-side email links for login.
   */
  async login(
    email: string,
    password: string,
  ): Promise<{
    user: UserSummary & { onboardingCompleted: boolean; emailVerified: boolean };
    accessToken: string;
    refreshToken: string;
  }> {
    const admin = this.supabaseAuth.getAdminClient();
    const supabaseUrl = this.config.get<string>('SUPABASE_URL')?.trim();
    const publishableKey =
      this.config.get<string>('SUPABASE_PUBLISHABLE_KEY')?.trim() ||
      this.config.get<string>('SUPABASE_ANON_KEY')?.trim();

    if (!admin || !supabaseUrl || !publishableKey) {
      throw new ServiceUnavailableException('Supabase is not configured on the API');
    }

    const normalized = email.trim().toLowerCase();
    const authUser = await this.findAuthUserByEmail(admin, normalized);
    if (!authUser) {
      throw new UnauthorizedException('No hay cuenta con este email. Regístrate primero.');
    }

    await this.ensureEmailConfirmed(admin, normalized, password);

    const anon = createClient(supabaseUrl, publishableKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    let { data, error } = await anon.auth.signInWithPassword({ email: normalized, password });
    if (error) {
      this.logger.debug(`signInWithPassword failed for ${normalized}: ${error.message}`);
      await this.ensureEmailConfirmed(admin, normalized, password);
      ({ data, error } = await anon.auth.signInWithPassword({ email: normalized, password }));
    }

    if (error || !data.session?.access_token || !data.session.refresh_token) {
      throw new UnauthorizedException('Email o contraseña incorrectos');
    }

    const session = data.session;
    const meta = (authUser.user_metadata ?? {}) as Record<string, unknown>;

    await this.otpService.markEmailVerified(normalized);

    const dbUser = await prisma.user.findFirst({
      where: { email: normalized },
      include: { profile: { include: { reputation: true } } },
    });

    const user = dbUser
      ? toUserSummary(dbUser)
      : await this.syncService.syncFromBearerToken(`Bearer ${session.access_token}`, {
          displayName: typeof meta.displayName === 'string' ? meta.displayName : undefined,
          username: typeof meta.username === 'string' ? meta.username : undefined,
        });

    return {
      user,
      accessToken: session.access_token,
      refreshToken: session.refresh_token,
    };
  }

  private async ensureEmailConfirmed(
    admin: NonNullable<ReturnType<SupabaseAuthService['getAdminClient']>>,
    email: string,
    password?: string,
  ) {
    const authUser = await this.findAuthUserByEmail(admin, email);
    if (!authUser) return;

    await admin.auth.admin.updateUserById(authUser.id, {
      email_confirm: true,
      ...(password ? { password } : {}),
    });
  }

  private async findAuthUserByEmail(
    admin: NonNullable<ReturnType<SupabaseAuthService['getAdminClient']>>,
    email: string,
  ) {
    let page = 1;
    while (page <= 10) {
      const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
      if (error) throw error;
      const match = data.users.find((u) => u.email?.trim().toLowerCase() === email);
      if (match) return match;
      if (data.users.length < 200) break;
      page += 1;
    }
    return null;
  }
}
