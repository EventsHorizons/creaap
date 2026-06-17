import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ChatService } from './chat.service';
import { SendMessageDto } from './dto/chat.dto';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';

@Controller('chat')
@UseGuards(AuthGuard('jwt'))
export class ChatController {
  constructor(private chat: ChatService) {}

  @Get('conversations')
  listConversations(@CurrentUser() user: JwtPayload) {
    return this.chat.listConversations(user.sub);
  }

  @Get('conversations/:id/messages')
  getMessages(@CurrentUser() user: JwtPayload, @Param('id') id: string) {
    return this.chat.getMessages(user.sub, id);
  }

  @Post('conversations/:id/read')
  markRead(@CurrentUser() user: JwtPayload, @Param('id') id: string) {
    return this.chat.markConversationRead(user.sub, id);
  }

  @Post('conversations/:id/messages')
  sendMessage(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
    @Body() dto: SendMessageDto,
  ) {
    return this.chat.sendMessage(user.sub, id, dto.body);
  }

  @Post('conversations/with/:userId')
  getOrCreate(@CurrentUser() user: JwtPayload, @Param('userId') otherUserId: string) {
    return this.chat.getOrCreateConversation(user.sub, otherUserId);
  }
}
