import { Injectable, UnauthorizedException, ConflictException, ForbiddenException, ServiceUnavailableException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';
import { prisma } from '../../prisma/prisma.service';
import { RegisterDto, LoginDto } from './dto/auth.dto';
import { Profile, ReputationScore } from '@prisma/client';
import { toProfileSummary } from '../../common/utils/profile.mapper';
import { EmailService } from '../email/email.service';

type ProfileWithReputation = (Profile & { reputation: ReputationScore | null }) | null;

@Injectable()
export class AuthService {
  constructor(
    private jwt: JwtService,
    private config: ConfigService,
    private email: EmailService,
  ) {}

  async register(dto: RegisterDto) {
    await this.assertRegistrationAllowed();
    const existing = await prisma.user.findFirst({
      where: {
        OR: [{ email: dto.email }, { profile: { username: dto.username } }],
      },
    });
    if (existing) {
      throw new ConflictException('Email or username already in use');
    }

    const passwordHash = await bcrypt.hash(dto.password, 12);
    const user = await prisma.user.create({
      data: {
        email: dto.email,
        passwordHash,
        profile: {
          create: {
            username: dto.username,
            displayName: dto.displayName,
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

    return this.issueTokens(user.id, user.email, user.profile);
  }

  async login(dto: LoginDto) {
    const user = await prisma.user.findUnique({
      where: { email: dto.email },
      include: { profile: { include: { reputation: true } } },
    });
    if (!user?.passwordHash) {
      throw new UnauthorizedException('Invalid credentials');
    }

    await this.assertLoginAllowed(user.role);

    const valid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (user.status !== 'ACTIVE') {
      throw new UnauthorizedException('Account suspended or banned');
    }

    return this.issueTokens(user.id, user.email, user.profile);
  }

  async refresh(refreshToken: string) {
    const stored = await prisma.refreshToken.findUnique({
      where: { token: refreshToken },
      include: { user: { include: { profile: { include: { reputation: true } } } } },
    });
    if (!stored || stored.expiresAt < new Date()) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    if (stored.user.status !== 'ACTIVE') {
      throw new UnauthorizedException('Account suspended or banned');
    }

    await prisma.refreshToken.delete({ where: { id: stored.id } });
    return this.issueTokens(stored.userId, stored.user.email, stored.user.profile);
  }

  async logout(refreshToken: string) {
    await prisma.refreshToken.deleteMany({ where: { token: refreshToken } });
    return { success: true };
  }

  async forgotPassword(email: string) {
    const user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });
    if (!user) {
      return { message: 'Si el email existe, recibirás instrucciones para restablecer tu contraseña.' };
    }

    await prisma.passwordResetToken.deleteMany({ where: { userId: user.id } });

    const token = randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

    await prisma.passwordResetToken.create({
      data: { userId: user.id, token, expiresAt },
    });

    const resetBase = this.config.get(
      'RESET_PASSWORD_BASE_URL',
      'http://localhost:8081/(auth)/reset-password',
    );
    const resetUrl = `${resetBase.replace(/\/$/, '')}?token=${encodeURIComponent(token)}`;

    try {
      await this.email.sendPasswordReset(user.email, resetUrl);
    } catch {
      throw new ServiceUnavailableException('No se pudo enviar el email de recuperación');
    }

    const isDev = this.config.get('NODE_ENV') !== 'production';
    return {
      message: 'Si el email existe, recibirás instrucciones para restablecer tu contraseña.',
      ...(isDev ? { devResetToken: token } : {}),
    };
  }

  async resetPassword(token: string, password: string) {
    const stored = await prisma.passwordResetToken.findUnique({ where: { token } });
    if (!stored || stored.expiresAt < new Date()) {
      throw new UnauthorizedException('Enlace inválido o expirado');
    }

    const passwordHash = await bcrypt.hash(password, 12);
    await prisma.$transaction([
      prisma.user.update({ where: { id: stored.userId }, data: { passwordHash } }),
      prisma.passwordResetToken.delete({ where: { id: stored.id } }),
      prisma.refreshToken.deleteMany({ where: { userId: stored.userId } }),
    ]);

    return { message: 'Contraseña actualizada. Ya puedes iniciar sesión.' };
  }

  private async issueTokens(userId: string, email: string, profile: ProfileWithReputation) {
    const payload = { sub: userId, email };
    const accessToken = this.jwt.sign(payload, {
      secret: this.config.get('JWT_SECRET'),
      expiresIn: this.config.get('JWT_EXPIRES_IN', '15m'),
    });

    const refreshToken = randomBytes(48).toString('hex');
    const expiresIn = this.config.get('JWT_REFRESH_EXPIRES_IN', '7d');
    const expiresAt = new Date(Date.now() + this.parseExpiry(expiresIn));

    await prisma.refreshToken.create({
      data: { token: refreshToken, userId, expiresAt },
    });

    const user = await prisma.user.findUnique({ where: { id: userId } });

    return {
      accessToken,
      refreshToken,
      user: {
        id: userId,
        email,
        onboardingCompleted: user?.onboardingCompleted ?? false,
        profile: profile ? toProfileSummary(profile) : null,
      },
    };
  }

  private async getPlatformSettings() {
    const rows = await prisma.platformSetting.findMany();
    const stored = Object.fromEntries(rows.map((r) => [r.key, r.value]));
    return {
      maintenanceMode: Boolean(stored.maintenanceMode ?? false),
      allowRegistration: stored.allowRegistration !== false,
    };
  }

  private async assertRegistrationAllowed() {
    const settings = await this.getPlatformSettings();
    if (settings.maintenanceMode) {
      throw new ServiceUnavailableException('La plataforma está en mantenimiento. Inténtalo más tarde.');
    }
    if (!settings.allowRegistration) {
      throw new ForbiddenException('El registro está cerrado temporalmente.');
    }
  }

  private async assertLoginAllowed(role: string) {
    const settings = await this.getPlatformSettings();
    if (settings.maintenanceMode && role !== 'ADMIN' && role !== 'MODERATOR') {
      throw new ServiceUnavailableException('La plataforma está en mantenimiento. Inténtalo más tarde.');
    }
  }

  private parseExpiry(exp: string): number {
    const match = exp.match(/^(\d+)([dhms])$/);
    if (!match) return 7 * 24 * 60 * 60 * 1000;
    const n = parseInt(match[1], 10);
    const unit = match[2];
    const multipliers: Record<string, number> = {
      d: 86400000,
      h: 3600000,
      m: 60000,
      s: 1000,
    };
    return n * (multipliers[unit] ?? 86400000);
  }
}
