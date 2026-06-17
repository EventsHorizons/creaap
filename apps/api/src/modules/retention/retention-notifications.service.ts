import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { prisma } from '../../prisma/prisma.service';

export type RetentionNotificationType =
  | 'DAILY_PICK'
  | 'STREAK'
  | 'RETURN_SUMMARY'
  | 'WEEKLY_PULSE'
  | 'SAVED_REMINDER'
  | 'OPPORTUNITY';

@Injectable()
export class RetentionNotificationsService {
  async notify(
    userId: string,
    payload: {
      type: RetentionNotificationType;
      title: string;
      body?: string;
      data?: Record<string, unknown>;
    },
  ) {
    await prisma.notification.create({
      data: {
        userId,
        type: payload.type,
        title: payload.title,
        body: payload.body,
        data: (payload.data ?? {}) as Prisma.InputJsonValue,
      },
    });
  }

  async hasTodayNotification(userId: string, type: RetentionNotificationType) {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const count = await prisma.notification.count({
      where: { userId, type, createdAt: { gte: start } },
    });
    return count > 0;
  }

  async notifyDailyPicks(userId: string, profileCount: number, postCount: number) {
    if (profileCount === 0 && postCount === 0) return;
    if (await this.hasTodayNotification(userId, 'DAILY_PICK')) return;

    await this.notify(userId, {
      type: 'DAILY_PICK',
      title: 'Tu selección de hoy está lista',
      body: `${profileCount} creativos y ${postCount} piezas elegidas para ti`,
      data: { route: '/(tabs)/discover' },
    });
  }

  async notifyStreakMilestone(userId: string, streak: number) {
    const milestones = [3, 7, 14, 30];
    if (!milestones.includes(streak)) return;

    const existing = await prisma.notification.findFirst({
      where: {
        userId,
        type: 'STREAK',
        data: { path: ['streak'], equals: streak },
      },
    });
    if (existing) return;

    await this.notify(userId, {
      type: 'STREAK',
      title: `${streak} días explorando`,
      body: 'Tu constancia abre mejores recomendaciones y conexiones.',
      data: { streak },
    });
  }

  async notifyReturnSummary(
    userId: string,
    summary: { newFollowers: number; newLikes: number; newComments: number; newMatches: number },
  ) {
    if (await this.hasTodayNotification(userId, 'RETURN_SUMMARY')) return;

    const total =
      summary.newFollowers + summary.newLikes + summary.newComments + summary.newMatches;
    if (total === 0) return;

    const parts: string[] = [];
    if (summary.newFollowers) parts.push(`${summary.newFollowers} seguidores`);
    if (summary.newLikes) parts.push(`${summary.newLikes} me gusta`);
    if (summary.newComments) parts.push(`${summary.newComments} comentarios`);
    if (summary.newMatches) parts.push(`${summary.newMatches} matches`);

    await this.notify(userId, {
      type: 'RETURN_SUMMARY',
      title: 'Mientras no estabas',
      body: parts.join(' · '),
      data: { route: '/notifications' },
    });
  }

  async notifyWeeklyPulse(userId: string, interactions: number, digestKey: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { lastRetentionDigestKey: true },
    });
    if (user?.lastRetentionDigestKey === digestKey) return;
    if (interactions < 2) return;

    await this.notify(userId, {
      type: 'WEEKLY_PULSE',
      title: 'Tu semana creativa',
      body: `${interactions} interacciones esta semana. Sigue explorando.`,
      data: { route: '/notifications' },
    });

    await prisma.user.update({
      where: { id: userId },
      data: { lastRetentionDigestKey: digestKey },
    });
  }

  async notifySavedReminder(userId: string, savedCount: number) {
    if (savedCount < 3) return;
    if (await this.hasTodayNotification(userId, 'SAVED_REMINDER')) return;

    await this.notify(userId, {
      type: 'SAVED_REMINDER',
      title: 'Tus referencias te esperan',
      body: `${savedCount} piezas guardadas para revisar cuando quieras`,
      data: { route: '/(tabs)/library' },
    });
  }

  async notifyNewOpportunities(userId: string, count: number) {
    if (count === 0) return;
    if (await this.hasTodayNotification(userId, 'OPPORTUNITY')) return;

    await this.notify(userId, {
      type: 'OPPORTUNITY',
      title: count === 1 ? 'Nueva oportunidad' : `${count} oportunidades nuevas`,
      body: 'Proyectos y convocatorias que podrían interesarte',
      data: { route: '/opportunities' },
    });
  }
}
