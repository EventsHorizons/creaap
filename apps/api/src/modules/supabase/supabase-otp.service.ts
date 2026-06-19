import {
  Injectable,
  Logger,
  ServiceUnavailableException,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient } from '@supabase/supabase-js';
import { prisma } from '../../prisma/prisma.service';
import { SupabaseAuthService } from './supabase-auth.service';
import { SupabaseSyncService } from './supabase-sync.service';

@Injectable()
export class SupabaseOtpService {
  private readonly logger = new Logger(SupabaseOtpService.name);

  constructor(
    private readonly config: ConfigService,
    private readonly supabaseAuth: SupabaseAuthService,
    private readonly syncService: SupabaseSyncService,
  ) {}

  async sendOtp(email: string): Promise<{ ok: true; message: string }> {
    const client = this.getAnonClient();
    const normalized = email.trim().toLowerCase();

    const { error } = await client.auth.signInWithOtp({
      email: normalized,
      options: { shouldCreateUser: false },
    });

    if (error) {
      this.logger.warn(`sendOtp failed for ${normalized}: ${error.message}`);
      throw new BadRequestException('No pudimos enviar el código. Revisa tu email e inténtalo de nuevo.');
    }

    return {
      ok: true,
      message: `Enviamos un código de 6 dígitos a ${normalized}`,
    };
  }

  async verifyOtp(
    email: string,
    code: string,
  ): Promise<{
    user: Awaited<ReturnType<SupabaseSyncService['syncFromBearerToken']>>;
    accessToken: string;
    refreshToken: string;
    emailVerified: boolean;
  }> {
    const client = this.getAnonClient();
    const normalized = email.trim().toLowerCase();
    const token = code.trim().replace(/\s/g, '');

    if (!/^\d{6}$/.test(token)) {
      throw new BadRequestException('Introduce el código de 6 dígitos');
    }

    const { data, error } = await client.auth.verifyOtp({
      email: normalized,
      token,
      type: 'email',
    });

    if (error || !data.session?.access_token || !data.session.refresh_token) {
      throw new UnauthorizedException('Código incorrecto o expirado');
    }

    const admin = this.supabaseAuth.getAdminClient();
    if (admin) {
      const authUser = data.user;
      if (authUser?.id) {
        await admin.auth.admin.updateUserById(authUser.id, { email_confirm: true });
      }
    }

    await this.markEmailVerified(normalized);

    const user = await this.syncService.syncFromBearerToken(
      `Bearer ${data.session.access_token}`,
      {},
    );

    return {
      user: { ...user, emailVerified: true },
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      emailVerified: true,
    };
  }

  async markEmailVerified(email: string) {
    await prisma.user.updateMany({
      where: { email: email.trim().toLowerCase() },
      data: { emailVerifiedAt: new Date() },
    });
  }

  private getAnonClient() {
    const url = this.config.get<string>('SUPABASE_URL')?.trim();
    const key =
      this.config.get<string>('SUPABASE_PUBLISHABLE_KEY')?.trim() ||
      this.config.get<string>('SUPABASE_ANON_KEY')?.trim();
    if (!url || !key) {
      throw new ServiceUnavailableException('Supabase is not configured');
    }
    return createClient(url, key, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }
}
