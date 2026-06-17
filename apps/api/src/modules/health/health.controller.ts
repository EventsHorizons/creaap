import { Controller, Get } from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';

@Controller('health')
export class HealthController {
  @Get()
  async check() {
    try {
      await prisma.$queryRaw`SELECT 1`;
      return { status: 'ok', timestamp: new Date().toISOString() };
    } catch {
      return { status: 'degraded', database: false, timestamp: new Date().toISOString() };
    }
  }
}
