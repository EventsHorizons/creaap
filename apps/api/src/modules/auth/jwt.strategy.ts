import { Strategy } from 'passport-strategy';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { ExtractJwt } from 'passport-jwt';
import * as jwt from 'jsonwebtoken';
import { prisma } from '../../prisma/prisma.service';
import { JwtPayload } from '../../common/decorators/current-user.decorator';
import { resolveJwtSecret } from './jwt-secret';
import { SupabaseAuthService } from '../supabase/supabase-auth.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  private readonly appSecret: string;

  constructor(
    config: ConfigService,
    private readonly supabaseAuth: SupabaseAuthService,
  ) {
    super();
    this.appSecret = resolveJwtSecret(config);
  }

  authenticate(req: Request): void {
    void this.resolveUser(req)
      .then((user) => this.success(user))
      .catch(() => this.fail(new UnauthorizedException(), 401));
  }

  private async resolveUser(req: Request): Promise<JwtPayload> {
    const token = ExtractJwt.fromAuthHeaderAsBearerToken()(req);
    if (!token) {
      throw new UnauthorizedException();
    }

    const decoded = jwt.decode(token) as { iss?: string; sub?: string } | null;
    const isSupabase = typeof decoded?.iss === 'string' && decoded.iss.includes('supabase');

    if (isSupabase && this.supabaseAuth.isEnabled()) {
      const payload = await this.supabaseAuth.verifyAccessToken(token);
      const user = await prisma.user.findFirst({
        where: { authId: payload.sub },
        select: { id: true, email: true, status: true },
      });

      if (!user || user.status !== 'ACTIVE') {
        throw new UnauthorizedException('Account inactive');
      }

      return { sub: user.id, email: user.email };
    }

    try {
      const payload = jwt.verify(token, this.appSecret) as { sub: string; email?: string };
      if (!payload.sub) {
        throw new UnauthorizedException();
      }

      const user = await prisma.user.findUnique({
        where: { id: payload.sub },
        select: { id: true, email: true, status: true },
      });

      if (!user || user.status !== 'ACTIVE') {
        throw new UnauthorizedException('Account inactive');
      }

      return { sub: user.id, email: user.email };
    } catch {
      throw new UnauthorizedException();
    }
  }
}
