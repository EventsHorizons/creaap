import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { prisma } from '../../prisma/prisma.service';
import { normalizeUserPair, toProfileSummary } from '../../common/utils/profile.mapper';
import { TrustService } from '../trust/trust.service';

@Injectable()
export class ChatService {
  constructor(private trust: TrustService) {}
  async assertParticipant(userId: string, conversationId: string) {
    const conversation = await prisma.conversation.findUnique({ where: { id: conversationId } });
    if (!conversation) throw new NotFoundException('Conversation not found');
    if (conversation.userAId !== userId && conversation.userBId !== userId) {
      throw new ForbiddenException();
    }
    return conversation;
  }
  async listConversations(userId: string) {
    const conversations = await prisma.conversation.findMany({
      where: { OR: [{ userAId: userId }, { userBId: userId }] },
      include: {
        userA: { include: { profile: { include: { reputation: true } } } },
        userB: { include: { profile: { include: { reputation: true } } } },
        messages: { orderBy: { createdAt: 'desc' }, take: 1 },
      },
      orderBy: { lastMessageAt: 'desc' },
    });

    const conversationIds = conversations.map((c) => c.id);
    const unreadGroups =
      conversationIds.length > 0
        ? await prisma.message.groupBy({
            by: ['conversationId'],
            where: {
              conversationId: { in: conversationIds },
              senderId: { not: userId },
              readAt: null,
            },
            _count: { id: true },
          })
        : [];
    const unreadByConversation = Object.fromEntries(
      unreadGroups.map((g) => [g.conversationId, g._count.id]),
    );

    return conversations.map((c) => {
      const other = c.userAId === userId ? c.userB : c.userA;
      const last = c.messages[0];
      return {
        id: c.id,
        participant: other.profile
          ? toProfileSummary({ ...other.profile, reputation: other.profile.reputation })
          : null,
        lastMessage: last?.body ?? null,
        lastMessageAt: last?.createdAt.toISOString() ?? c.createdAt.toISOString(),
        unreadCount: unreadByConversation[c.id] ?? 0,
      };
    });
  }

  async getOrCreateConversation(userId: string, otherUserId: string) {
    await this.trust.assertCanInteract(userId, otherUserId);
    const [userAId, userBId] = normalizeUserPair(userId, otherUserId);
    return prisma.conversation.upsert({
      where: { userAId_userBId: { userAId, userBId } },
      create: { userAId, userBId },
      update: {},
    });
  }

  async getMessages(userId: string, conversationId: string) {
    await this.assertParticipant(userId, conversationId);

    const messages = await prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'asc' },
      take: 100,
    });

    return messages.map((m) => ({
      id: m.id,
      conversationId: m.conversationId,
      senderId: m.senderId,
      body: m.body,
      createdAt: m.createdAt.toISOString(),
    }));
  }

  async markConversationRead(userId: string, conversationId: string) {
    await this.assertParticipant(userId, conversationId);

    await prisma.message.updateMany({
      where: {
        conversationId,
        senderId: { not: userId },
        readAt: null,
      },
      data: { readAt: new Date() },
    });

    return { success: true };
  }

  async sendMessage(userId: string, conversationId: string, body: string) {
    const conversation = await this.assertParticipant(userId, conversationId);
    const recipientId =
      conversation.userAId === userId ? conversation.userBId : conversation.userAId;
    await this.trust.assertCanInteract(userId, recipientId);

    const trimmed = body.trim();
    if (trimmed.length < 1 || trimmed.length > 2000) {
      throw new ForbiddenException('Invalid message');
    }

    const message = await prisma.message.create({
      data: { conversationId, senderId: userId, body: trimmed },
    });

    await prisma.conversation.update({
      where: { id: conversationId },
      data: { lastMessageAt: new Date() },
    });

    await prisma.notification.create({
      data: {
        userId: recipientId,
        type: 'MESSAGE',
        title: 'Nuevo mensaje',
        body: trimmed.slice(0, 120),
        data: { conversationId },
      },
    });

    return {
      id: message.id,
      conversationId: message.conversationId,
      senderId: message.senderId,
      body: message.body,
      createdAt: message.createdAt.toISOString(),
    };
  }
}
