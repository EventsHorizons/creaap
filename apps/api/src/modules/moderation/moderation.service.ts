import {
  Injectable,
  BadRequestException,
  NotFoundException,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { ReportStatus } from '@prisma/client';
import { prisma } from '../../prisma/prisma.service';
import { CreateReportDto } from './dto/report.dto';

const ALLOWED_TARGET_TYPES = ['PROFILE', 'POST', 'USER', 'SUPPORT'] as const;
const MAX_REPORTS_PER_DAY = 10;

@Injectable()
export class ModerationService {
  async createReport(reporterId: string, dto: CreateReportDto) {
    const targetType = dto.targetType.toUpperCase();
    if (!ALLOWED_TARGET_TYPES.includes(targetType as (typeof ALLOWED_TARGET_TYPES)[number])) {
      throw new BadRequestException('Invalid report target type');
    }

    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const recentCount = await prisma.report.count({
      where: { reporterId, createdAt: { gte: since } },
    });
    if (recentCount >= MAX_REPORTS_PER_DAY) {
      throw new HttpException('Daily report limit reached', HttpStatus.TOO_MANY_REQUESTS);
    }

    const targetUserId = await this.resolveTargetUserId(targetType, dto.targetId);
    if (targetType !== 'SUPPORT' && targetUserId === reporterId) {
      throw new BadRequestException('Cannot report yourself');
    }

    const duplicate = await prisma.report.findFirst({
      where: {
        reporterId,
        targetType,
        targetId: dto.targetId,
        status: { in: ['OPEN', 'REVIEWING'] },
      },
    });
    if (duplicate) {
      return { id: duplicate.id, status: duplicate.status, message: 'Report already submitted' };
    }

    const report = await prisma.report.create({
      data: {
        reporterId,
        targetType,
        targetId: dto.targetId,
        reason: dto.reason,
        details: dto.details?.trim(),
      },
    });

    return { id: report.id, status: report.status };
  }

  private async resolveTargetUserId(targetType: string, targetId: string): Promise<string | null> {
    if (targetType === 'SUPPORT') return null;
    if (targetType === 'USER') {
      const user = await prisma.user.findUnique({ where: { id: targetId } });
      if (!user) throw new NotFoundException('Report target not found');
      return user.id;
    }
    if (targetType === 'PROFILE') {
      const profile = await prisma.profile.findUnique({ where: { id: targetId } });
      if (!profile) throw new NotFoundException('Report target not found');
      return profile.userId;
    }
    if (targetType === 'POST') {
      const post = await prisma.post.findUnique({ where: { id: targetId } });
      if (!post) throw new NotFoundException('Report target not found');
      return post.authorId;
    }
    return null;
  }

  async listReports(status?: string) {
    const validStatuses: ReportStatus[] = ['OPEN', 'REVIEWING', 'RESOLVED', 'DISMISSED'];
    const filterStatus = status && validStatuses.includes(status as ReportStatus)
      ? (status as ReportStatus)
      : undefined;

    return prisma.report.findMany({
      where: filterStatus ? { status: filterStatus } : undefined,
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: {
        reporter: { select: { email: true, profile: { select: { username: true } } } },
      },
    }).then((rows) =>
      rows.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
      })),
    );
  }

  async reviewReport(reportId: string) {
    return prisma.report.update({
      where: { id: reportId },
      data: { status: 'REVIEWING' },
    });
  }

  async resolveReport(reportId: string, status: 'RESOLVED' | 'DISMISSED') {
    const report = await prisma.report.update({
      where: { id: reportId },
      data: { status },
    });

    if (status === 'RESOLVED' && report.targetType === 'POST') {
      await prisma.post.updateMany({
        where: { id: report.targetId },
        data: { visibility: 'PRIVATE' },
      });
    }

    return report;
  }
}
