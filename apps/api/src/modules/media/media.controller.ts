import {
  Controller,
  Post,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  Body,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '@nestjs/passport';
import { memoryStorage } from 'multer';
import { MediaService } from './media.service';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';

@Controller('media')
@UseGuards(AuthGuard('jwt'))
export class MediaController {
  constructor(private media: MediaService) {}

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
      limits: { fileSize: 50 * 1024 * 1024 },
    }),
  )
  upload(
    @CurrentUser() user: JwtPayload,
    @UploadedFile() file: Express.Multer.File,
    @Body('type') type?: 'IMAGE' | 'VIDEO' | 'AUDIO',
  ) {
    if (!file) throw new BadRequestException('file is required');
    return this.media.upload(user.sub, file, type);
  }
}
