import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { ChatService } from './chat.service';
import { prisma } from '../../prisma/prisma.service';
import { resolveJwtSecret } from '../auth/jwt-secret';
import { resolveCorsOrigin } from '../../cors.config';

@WebSocketGateway({
  cors: {
    credentials: true,
    origin: (origin, callback) => resolveCorsOrigin(origin, callback),
  },
  namespace: '/realtime',
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  private userSockets = new Map<string, Set<string>>();

  constructor(
    private jwt: JwtService,
    private config: ConfigService,
    private chat: ChatService,
  ) {}

  async handleConnection(client: Socket) {
    try {
      const token =
        (client.handshake.auth?.token as string) ||
        (client.handshake.headers.authorization?.replace('Bearer ', '') ?? '');
      const payload = this.jwt.verify(token, {
        secret: resolveJwtSecret(this.config),
      }) as { sub: string };

      const user = await prisma.user.findUnique({
        where: { id: payload.sub },
        select: { id: true, status: true },
      });
      if (!user || user.status !== 'ACTIVE') {
        client.disconnect();
        return;
      }

      client.data.userId = payload.sub;
      if (!this.userSockets.has(payload.sub)) {
        this.userSockets.set(payload.sub, new Set());
      }
      this.userSockets.get(payload.sub)!.add(client.id);
    } catch {
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    const userId = client.data.userId as string | undefined;
    if (userId) {
      this.userSockets.get(userId)?.delete(client.id);
    }
  }

  @SubscribeMessage('joinConversation')
  async handleJoin(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { conversationId: string },
  ) {
    const userId = client.data.userId as string | undefined;
    if (!userId) return { error: 'unauthorized' };

    try {
      await this.chat.assertParticipant(userId, data.conversationId);
      client.join(`conv:${data.conversationId}`);
      return { joined: data.conversationId };
    } catch {
      return { error: 'forbidden' };
    }
  }

  @SubscribeMessage('sendMessage')
  async handleMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { conversationId: string; body: string },
  ) {
    const userId = client.data.userId as string;
    if (!userId) return { error: 'unauthorized' };

    const body = data?.body?.trim();
    if (!body || body.length > 2000) {
      return { error: 'invalid message' };
    }

    const message = await this.chat.sendMessage(userId, data.conversationId, body);
    this.server.to(`conv:${data.conversationId}`).emit('newMessage', message);
    return message;
  }

  emitToUser(userId: string, event: string, payload: unknown) {
    const sockets = this.userSockets.get(userId);
    if (!sockets) return;
    for (const socketId of sockets) {
      this.server.to(socketId).emit(event, payload);
    }
  }
}
