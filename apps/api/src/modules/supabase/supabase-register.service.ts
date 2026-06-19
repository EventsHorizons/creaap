import {
  ConflictException,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { prisma } from '../../prisma/prisma.service';
import { SupabaseAuthService } from './supabase-auth.service';
import { EmailService } from '../email/email.service';
import { SupabaseOtpService } from './supabase-otp.service';
import { toUserSummary } from '../../common/utils/user.mapper';
import type { SupabaseRegisterDto } from './dto/supabase-register.dto';
import type { UserSummary } from '@creaap/types';

export type RegisterResult =
  | (UserSummary & { onboardingCompleted: boolean; emailVerified: boolean; needsOtpVerification?: false })
  | {
      needsOtpVerification: true;
      email: string;
      message: string;
    };

@Injectable()
export class SupabaseRegisterService {
  private readonly logger = new Logger(SupabaseRegisterService.name);

  constructor(
    private readonly supabaseAuth: SupabaseAuthService,
    private readonly email: EmailService,
    private readonly config: ConfigService,
    private readonly otpService: SupabaseOtpService,
  ) {}

  /**
   * Creates Supabase + Prisma user and sends confirmation email with a working redirect link.
   */
  async register(dto: SupabaseRegisterDto): Promise<RegisterResult> {
    const admin = this.supabaseAuth.getAdminClient();
    if (!admin) {
      throw new ServiceUnavailableException('Supabase admin is not configured');
    }

    const email = dto.email.trim().toLowerCase();
    const username = dto.username.trim().toLowerCase();
    const displayName = dto.displayName.trim();
    const redirectTo = dto.redirectTo?.trim() || this.defaultRedirectUrl();
    const isDemoEmail = email.endsWith('@creaap.app');

    const existingProfile = await prisma.profile.findUnique({ where: { username } });
    if (existingProfile) {
      throw new ConflictException('Username already in use');
    }

    const existingPrisma = await prisma.user.findUnique({ where: { email } });
    if (existingPrisma?.authId) {
      throw new ConflictException('Email already registered');
    }

    let authId = existingPrisma?.authId ?? undefined;

    if (!authId) {
      const { data, error } = await admin.auth.admin.createUser({
        email,
        password: dto.password,
        email_confirm: isDemoEmail,
        user_metadata: { displayName, username },
      });

      if (error) {
        const duplicate =
          error.message?.toLowerCase().includes('already') ||
          error.message?.toLowerCase().includes('registered');
        if (duplicate) {
          authId = await this.resolveExistingAuthUser(
            admin,
            email,
            dto.password,
            displayName,
            username,
            isDemoEmail,
          );
        } else {
          throw new ConflictException(error.message);
        }
      } else {
        authId = data.user.id;
      }
    } else {
      await admin.auth.admin.updateUserById(authId, {
        password: dto.password,
        email_confirm: isDemoEmail,
        user_metadata: { displayName, username },
      });
    }

    let user = existingPrisma;
    if (!user) {
      user = await prisma.user.create({
        data: {
          email,
          authId,
          onboardingCompleted: true,
          profile: {
            create: {
              username,
              displayName,
              reputation: { create: {} },
            },
          },
          collections: {
            create: [
              { title: 'Inspiración', type: 'MOODBOARD' },
              { title: 'Referencias', type: 'REFERENCES' },
            ],
          },
        },
        include: { profile: { include: { reputation: true } } },
      });
    } else if (!user.authId) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: { authId },
        include: { profile: { include: { reputation: true } } },
      });
    } else {
      user = await prisma.user.findUniqueOrThrow({
        where: { id: user.id },
        include: { profile: { include: { reputation: true } } },
      });
    }

    const fullUser = await prisma.user.findUniqueOrThrow({
      where: { id: user.id },
      include: { profile: { include: { reputation: true } } },
    });

    if (isDemoEmail) {
      await prisma.user.update({
        where: { id: fullUser.id },
        data: { emailVerifiedAt: fullUser.emailVerifiedAt ?? new Date() },
      });
      const refreshed = await prisma.user.findUniqueOrThrow({
        where: { id: fullUser.id },
        include: { profile: { include: { reputation: true } } },
      });
      return toUserSummary(refreshed);
    }

    try {
      const otp = await this.otpService.sendOtp(email);
      return {
        needsOtpVerification: true,
        email,
        message: otp.message,
      };
    } catch (err) {
      this.logger.warn(`OTP send failed after register for ${email}: ${err}`);
      return {
        needsOtpVerification: true,
        email,
        message: 'Cuenta creada. Pulsa reenviar código en la siguiente pantalla.',
      };
    }
  }

  async resendConfirmation(email: string, redirectTo?: string) {
    const admin = this.supabaseAuth.getAdminClient();
    if (!admin) {
      throw new ServiceUnavailableException('Supabase admin is not configured');
    }

    const normalized = email.trim().toLowerCase();
    const authUser = await this.findAuthUserByEmail(admin, normalized);
    if (!authUser) {
      return { ok: true, message: 'Si el email existe, recibirás un enlace.' };
    }

    await admin.auth.admin.updateUserById(authUser.id, { email_confirm: true });

    return {
      ok: true,
      message: 'Tu cuenta ya está activa. Ve al login e entra con tu contraseña.',
    };
  }

  async forgotPassword(email: string, redirectTo?: string) {
    const admin = this.supabaseAuth.getAdminClient();
    if (!admin) {
      throw new ServiceUnavailableException('Supabase admin is not configured');
    }

    const normalized = email.trim().toLowerCase();
    const authUser = await this.findAuthUserByEmail(admin, normalized);
    if (!authUser) {
      return { ok: true, message: 'Si el email existe, recibirás instrucciones para restablecer tu contraseña.' };
    }

    const target = redirectTo?.trim() || this.defaultResetRedirectUrl();
    const resetUrl = await this.buildAuthLink(admin, 'recovery', normalized, undefined, target);
    const sent = await this.email.trySend({
      to: normalized,
      subject: 'Restablece tu contraseña en Creaap',
      html: `<p>Restablece tu contraseña:</p><p><a href="${resetUrl}">Restablecer contraseña</a></p>`,
      text: resetUrl,
    });

    if (!sent) {
      this.logger.log(`[dev] Reset ${normalized}: ${resetUrl}`);
    }

    return {
      ok: true,
      message: 'Si el email existe, recibirás instrucciones para restablecer tu contraseña.',
      ...(this.config.get('NODE_ENV') !== 'production' ? { devResetUrl: resetUrl } : {}),
    };
  }

  async confirmEmail(
    email: string,
    password?: string,
  ): Promise<{ ok: true; email: string; confirmed: boolean }> {
    const admin = this.supabaseAuth.getAdminClient();
    if (!admin) {
      throw new ServiceUnavailableException('Supabase admin is not configured');
    }

    const normalized = email.trim().toLowerCase();
    const authUser = await this.findAuthUserByEmail(admin, normalized);
    if (!authUser) {
      throw new ConflictException('No existe cuenta con este email. Regístrate primero.');
    }

    await admin.auth.admin.updateUserById(authUser.id, {
      email_confirm: true,
      ...(password ? { password } : {}),
    });

    return { ok: true, email: normalized, confirmed: true };
  }

  /** Auto-confirms email before client signIn (all accounts). */
  async prepareLogin(
    email: string,
    password?: string,
  ): Promise<{ ok: true; email: string }> {
    const admin = this.supabaseAuth.getAdminClient();
    if (!admin) {
      throw new ServiceUnavailableException('Supabase admin is not configured');
    }

    const normalized = email.trim().toLowerCase();
    const authUser = await this.findAuthUserByEmail(admin, normalized);
    if (!authUser) {
      throw new ConflictException('Email o contraseña incorrectos');
    }

    await admin.auth.admin.updateUserById(authUser.id, {
      email_confirm: true,
      ...(password ? { password } : {}),
    });

    return { ok: true, email: normalized };
  }

  private async buildAuthLink(
    admin: NonNullable<ReturnType<SupabaseAuthService['getAdminClient']>>,
    type: 'signup' | 'recovery' | 'magiclink',
    email: string,
    password: string | undefined,
    redirectTo: string,
  ): Promise<string> {
    const options = { redirectTo };

    const result =
      type === 'signup'
        ? await admin.auth.admin.generateLink({
            type: 'signup',
            email,
            password: password ?? '',
            options,
          })
        : type === 'recovery'
          ? await admin.auth.admin.generateLink({
              type: 'recovery',
              email,
              options,
            })
          : await admin.auth.admin.generateLink({
              type: 'magiclink',
              email,
              options,
            });

    const { data, error } = result;
    if (error || !data.properties?.action_link) {
      this.logger.error(`generateLink failed (${type}): ${error?.message ?? 'no link'}`);
      throw new ServiceUnavailableException('No se pudo generar el enlace de email');
    }

    return data.properties.action_link;
  }

  private defaultRedirectUrl(): string {
    return (
      this.config.get<string>('AUTH_REDIRECT_URL')?.trim() ||
      'creaap://auth/callback'
    );
  }

  private defaultResetRedirectUrl(): string {
    return (
      this.config.get<string>('AUTH_RESET_REDIRECT_URL')?.trim() ||
      'creaap://auth/reset-password'
    );
  }

  private async resolveExistingAuthUser(
    admin: NonNullable<ReturnType<SupabaseAuthService['getAdminClient']>>,
    email: string,
    password: string,
    displayName: string,
    username: string,
    emailConfirm: boolean,
  ): Promise<string> {
    const existing = await this.findAuthUserByEmail(admin, email);
    if (!existing) {
      throw new ConflictException('Email already registered');
    }
    await admin.auth.admin.updateUserById(existing.id, {
      password,
      email_confirm: emailConfirm,
      user_metadata: { displayName, username },
    });
    return existing.id;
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
