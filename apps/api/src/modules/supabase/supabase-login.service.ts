import {
  Injectable,
  Logger,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, type User } from '@supabase/supabase-js';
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
   * Server-side login: confirms email if needed, signs in with Supabase, syncs Prisma user.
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
    const anon = createClient(supabaseUrl, publishableKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    try {
      let { data, error } = await anon.auth.signInWithPassword({
        email: normalized,
        password,
      });

      // Unconfirmed email → admin-confirm then retry once.
      if (error && /not confirmed|email.*confirm/i.test(error.message)) {
        await this.ensureEmailConfirmed(admin, normalized, password);
        ({ data, error } = await anon.auth.signInWithPassword({
          email: normalized,
          password,
        }));
      }

      // Wrong password / unknown user often comes as invalid credentials.
      // If Auth returned a hard infrastructure failure, map below.
      if (error || !data.session?.access_token || !data.session.refresh_token) {
        if (error && this.isInfraAuthError(error)) {
          this.throwIfSupabaseUnreachable(error);
        }
        const msg = error?.message?.toLowerCase() ?? '';
        if (msg.includes('invalid login') || msg.includes('invalid credentials')) {
          throw new UnauthorizedException('Email o contraseña incorrectos');
        }
        // Soft existence check only when sign-in failed for other auth reasons
        const exists = await this.findAuthUserByEmail(admin, normalized);
        if (!exists) {
          throw new UnauthorizedException('No hay cuenta con este email. Regístrate primero.');
        }
        throw new UnauthorizedException('Email o contraseña incorrectos');
      }

      const session = data.session;
      const authUser: User | null = data.user ?? null;
      const meta = (authUser?.user_metadata ?? {}) as Record<string, unknown>;

      await this.otpService.markEmailVerified(normalized);

      let dbUser;
      try {
        dbUser = await prisma.user.findFirst({
          where: { email: normalized },
          include: { profile: { include: { reputation: true } } },
        });
      } catch (e) {
        this.throwIfDatabaseUnreachable(e);
        throw e;
      }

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
    } catch (e) {
      if (
        e instanceof UnauthorizedException ||
        e instanceof ServiceUnavailableException
      ) {
        throw e;
      }
      this.throwIfSupabaseUnreachable(e);
      this.throwIfDatabaseUnreachable(e);
      throw e;
    }
  }

  private isInfraAuthError(error: { message?: string; name?: string; status?: number }): boolean {
    const msg = error.message ?? '';
    const name = error.name ?? '';
    return (
      name.includes('AuthRetryable') ||
      name.includes('AuthUnknown') ||
      msg.includes('fetch failed') ||
      msg.includes('DOCTYPE') ||
      msg.includes('not valid JSON') ||
      msg.includes('ENOTFOUND') ||
      (typeof error.status === 'number' && error.status >= 500)
    );
  }

  private throwIfSupabaseUnreachable(error: unknown): never | void {
    const msg = this.errorText(error);
    const name = error instanceof Error ? error.name : '';
    if (
      name.includes('AuthRetryable') ||
      name.includes('AuthUnknown') ||
      msg.includes('fetch failed') ||
      msg.includes('ENOTFOUND') ||
      msg.includes('ECONNREFUSED') ||
      msg.includes('ECONNRESET') ||
      msg.includes('DOCTYPE') ||
      msg.includes('not valid JSON') ||
      msg.includes('521') ||
      msg.includes('Failed to fetch')
    ) {
      throw new ServiceUnavailableException(
        'Supabase Auth no está disponible (proyecto pausado o sin DNS). Restaura el proyecto en el dashboard y reintenta.',
      );
    }
  }

  private throwIfDatabaseUnreachable(error: unknown): never | void {
    const msg = this.errorText(error);
    if (
      msg.includes('ENOTFOUND') ||
      msg.includes('tenant/user') ||
      msg.includes("Can't reach database") ||
      msg.includes('does not exist in the current database') ||
      msg.includes('P1001') ||
      msg.includes('P1017') ||
      msg.includes('P2022')
    ) {
      throw new ServiceUnavailableException(
        'Base de datos desincronizada o no disponible. Aplica migraciones pendientes (p. ej. Profile.creativeIntent) y reintenta.',
      );
    }
  }

  private errorText(error: unknown): string {
    if (!(error instanceof Error)) return String(error);
    const cause =
      'cause' in error && error.cause instanceof Error
        ? ` ${error.cause.message}`
        : error.cause
          ? ` ${String(error.cause)}`
          : '';
    return `${error.name} ${error.message}${cause}`;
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
