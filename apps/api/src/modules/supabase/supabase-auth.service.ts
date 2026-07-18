import { Injectable, Logger, OnModuleInit, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import * as jwt from 'jsonwebtoken';

export interface SupabaseJwtPayload {
  sub: string;
  email?: string;
  role?: string;
  aud?: string;
  iss?: string;
}

@Injectable()
export class SupabaseAuthService implements OnModuleInit {
  private readonly logger = new Logger(SupabaseAuthService.name);
  private readonly jwtSecret: string | undefined;
  private readonly supabaseUrl: string | undefined;
  private readonly admin: SupabaseClient | null;

  constructor(private readonly config: ConfigService) {
    this.jwtSecret = this.config.get<string>('SUPABASE_JWT_SECRET')?.trim() || undefined;
    this.supabaseUrl = this.config.get<string>('SUPABASE_URL')?.trim() || undefined;
    const serviceRoleKey = this.config.get<string>('SUPABASE_SERVICE_ROLE_KEY')?.trim();

    this.admin =
      this.supabaseUrl && serviceRoleKey
        ? createClient(this.supabaseUrl, serviceRoleKey, {
            auth: { autoRefreshToken: false, persistSession: false },
          })
        : null;
  }

  onModuleInit() {
    const dbUrl = this.config.get<string>('DATABASE_URL') ?? '';
    const usesSupabaseDb = /supabase\.com|pooler\.supabase/.test(dbUrl);
    const mobileConfigured = Boolean(this.supabaseUrl);

    if ((usesSupabaseDb || mobileConfigured) && !this.isEnabled()) {
      this.logger.warn(
        'Supabase Auth verification disabled. Set SUPABASE_JWT_SECRET or SUPABASE_SERVICE_ROLE_KEY.',
      );
    }
  }

  isEnabled(): boolean {
    return Boolean(this.jwtSecret || this.admin);
  }

  /** Server-side probe — avoids browser CORS against Auth health. */
  async probeAuthReachable(timeoutMs = 5000): Promise<boolean> {
    if (!this.supabaseUrl) return false;
    const key =
      this.config.get<string>('SUPABASE_SERVICE_ROLE_KEY')?.trim() ||
      this.config.get<string>('SUPABASE_PUBLISHABLE_KEY')?.trim() ||
      this.config.get<string>('SUPABASE_ANON_KEY')?.trim() ||
      'probe';

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(`${this.supabaseUrl.replace(/\/$/, '')}/auth/v1/health`, {
        method: 'GET',
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        signal: controller.signal,
      });
      // Any HTTP answer means DNS/TLS + Auth edge is up (401 without valid key is normal).
      return res.status > 0 && res.status < 600;
    } catch (e) {
      this.logger.warn(
        `Supabase Auth probe failed: ${e instanceof Error ? e.message : String(e)}`,
      );
      return false;
    } finally {
      clearTimeout(timer);
    }
  }

  getAdminClient(): SupabaseClient | null {
    return this.admin;
  }

  async getAuthUserFromToken(token: string): Promise<User> {
    if (!this.admin) {
      throw new UnauthorizedException('Supabase admin is not configured');
    }
    const { data, error } = await this.admin.auth.getUser(token);
    if (error || !data.user) {
      throw new UnauthorizedException('Invalid Supabase token');
    }
    return data.user;
  }

  async verifyAccessToken(token: string): Promise<SupabaseJwtPayload> {
    if (!this.isEnabled()) {
      throw new UnauthorizedException('Supabase auth is not configured');
    }

    if (this.admin) {
      const user = await this.getAuthUserFromToken(token);
      return {
        sub: user.id,
        email: user.email ?? undefined,
        role: user.role,
      };
    }

    try {
      const payload = jwt.verify(token, this.jwtSecret!, {
        algorithms: ['HS256'],
      }) as SupabaseJwtPayload;

      if (!payload.sub) {
        throw new UnauthorizedException('Invalid Supabase token');
      }

      return payload;
    } catch {
      throw new UnauthorizedException('Invalid Supabase token');
    }
  }
}
