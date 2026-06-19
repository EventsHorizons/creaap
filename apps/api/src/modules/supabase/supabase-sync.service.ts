import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';
import { SupabaseAuthService } from './supabase-auth.service';
import { toUserSummary } from '../../common/utils/user.mapper';
import { slugify } from '../../common/utils/profile.mapper';
import type { UserSummary } from '@creaap/types';

export interface SupabaseSyncDto {
  displayName?: string;
  username?: string;
}

@Injectable()
export class SupabaseSyncService {
  constructor(private readonly supabaseAuth: SupabaseAuthService) {}

  async syncFromBearerToken(
    authorizationHeader: string | undefined,
    dto: SupabaseSyncDto = {},
  ): Promise<UserSummary & { onboardingCompleted: boolean; emailVerified: boolean }> {
    const token = this.extractBearer(authorizationHeader);
    const payload = await this.supabaseAuth.verifyAccessToken(token);
    const email = payload.email?.trim().toLowerCase();
    if (!email) {
      throw new UnauthorizedException('Supabase token missing email');
    }

    const authId = payload.sub;
    let user = await prisma.user.findFirst({
      where: { OR: [{ authId }, { email }] },
      include: { profile: { include: { reputation: true } } },
    });

    if (user && !user.authId) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: { authId },
        include: { profile: { include: { reputation: true } } },
      });
    }

    if (!user) {
      const authUser = await this.supabaseAuth.getAuthUserFromToken(token);
      const meta = (authUser.user_metadata ?? {}) as Record<string, unknown>;
      const displayName =
        dto.displayName?.trim() ||
        (typeof meta.full_name === 'string' ? meta.full_name : '') ||
        (typeof meta.name === 'string' ? meta.name : '') ||
        email.split('@')[0];
      const username =
        dto.username?.trim().toLowerCase() ||
        (await this.generateUniqueUsername(displayName, email));

      user = await prisma.user.create({
        data: {
          email,
          authId,
          onboardingCompleted: true,
          emailVerifiedAt: authUser.email_confirmed_at ? new Date(authUser.email_confirmed_at) : new Date(),
          profile: {
            create: {
              username,
              displayName,
              avatarUrl:
                typeof meta.avatar_url === 'string'
                  ? meta.avatar_url
                  : typeof meta.picture === 'string'
                    ? meta.picture
                    : undefined,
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
    } else if (!user.emailVerifiedAt && email) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: { emailVerifiedAt: user.emailVerifiedAt ?? new Date() },
        include: { profile: { include: { reputation: true } } },
      });
    }

    if (user.status !== 'ACTIVE') {
      throw new UnauthorizedException('Account suspended or banned');
    }

    return toUserSummary(user);
  }

  private async generateUniqueUsername(displayName: string, email: string): Promise<string> {
    const base = slugify(displayName).replace(/-/g, '_').slice(0, 20) || email.split('@')[0].slice(0, 20);
    const sanitized = base.replace(/[^a-z0-9_]/g, '').slice(0, 24) || 'creativo';
    let candidate = sanitized;
    for (let i = 0; i < 8; i += 1) {
      const taken = await prisma.profile.findUnique({ where: { username: candidate } });
      if (!taken) return candidate;
      candidate = `${sanitized}_${Math.floor(Math.random() * 9000 + 1000)}`.slice(0, 30);
    }
    throw new ConflictException('No se pudo generar un usuario único');
  }

  private extractBearer(header: string | undefined): string {
    if (!header?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing bearer token');
    }
    return header.slice(7).trim();
  }
}
