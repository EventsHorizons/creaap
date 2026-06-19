import {
  Injectable,
  BadRequestException,
  PayloadTooLargeException,
} from '@nestjs/common';
import { MediaType } from '@prisma/client';
import { randomUUID } from 'crypto';
import { extname } from 'path';
import { prisma } from '../../prisma/prisma.service';
import { StorageService } from './storage.service';

const MAX_SIZE = 50 * 1024 * 1024; // 50MB
const ALLOWED = {
  image: ['.jpg', '.jpeg', '.png', '.webp', '.gif'],
  video: ['.mp4', '.mov', '.webm'],
  audio: ['.mp3', '.wav', '.m4a'],
};

const MIME_BY_EXT: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.mp4': 'video/mp4',
  '.mov': 'video/quicktime',
  '.webm': 'video/webm',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.m4a': 'audio/mp4',
};

const MAGIC: Array<{ type: MediaType; check: (buf: Buffer) => boolean }> = [
  { type: 'IMAGE', check: (b) => b[0] === 0xff && b[1] === 0xd8 },
  { type: 'IMAGE', check: (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 },
  { type: 'IMAGE', check: (b) => b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 },
  { type: 'IMAGE', check: (b) => b.length > 12 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50 },
  { type: 'VIDEO', check: (b) => b.length > 8 && b[4] === 0x66 && b[5] === 0x74 && b[6] === 0x79 && b[7] === 0x70 },
  { type: 'AUDIO', check: (b) => b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33 },
  { type: 'AUDIO', check: (b) => b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 },
  { type: 'AUDIO', check: (b) => b.length > 2 && b[0] === 0xff && (b[1] === 0xfb || b[1] === 0xf3) },
];

@Injectable()
export class MediaService {
  constructor(private storage: StorageService) {}

  async upload(
    userId: string,
    file: Express.Multer.File,
    type?: 'IMAGE' | 'VIDEO' | 'AUDIO',
  ) {
    if (!file?.buffer?.length) throw new BadRequestException('No file provided');
    if (file.size > MAX_SIZE) throw new PayloadTooLargeException('File too large');

    let ext = extname(file.originalname || '').toLowerCase();
    const mediaType = type ?? this.detectType(ext);

    if (!ext || !this.isAllowedExt(ext, mediaType)) {
      ext = this.defaultExt(mediaType);
    }

    this.validateMagicBytes(file.buffer, mediaType);

    const mimetype = this.resolveMime(file.mimetype, ext, mediaType);
    const filename = `${randomUUID()}${ext}`;
    const url = await this.storage.save(filename, file.buffer, mimetype);

    const asset = await prisma.mediaAsset.create({
      data: {
        ownerId: userId,
        type: mediaType as MediaType,
        url,
        status: 'READY',
      },
    });

    return { id: asset.id, url, type: asset.type };
  }

  private detectType(ext: string): MediaType {
    if (ALLOWED.video.includes(ext)) return 'VIDEO';
    if (ALLOWED.audio.includes(ext)) return 'AUDIO';
    return 'IMAGE';
  }

  private isAllowedExt(ext: string, type: MediaType): boolean {
    const map: Record<MediaType, string[]> = {
      IMAGE: ALLOWED.image,
      VIDEO: ALLOWED.video,
      AUDIO: ALLOWED.audio,
    };
    return map[type].includes(ext);
  }

  private defaultExt(type: MediaType): string {
    if (type === 'VIDEO') return '.mp4';
    if (type === 'AUDIO') return '.mp3';
    return '.jpg';
  }

  private resolveMime(
    incoming: string | undefined,
    ext: string,
    type: MediaType,
  ): string {
    if (incoming && incoming !== 'application/octet-stream') {
      return incoming;
    }
    if (MIME_BY_EXT[ext]) return MIME_BY_EXT[ext];
    if (type === 'VIDEO') return 'video/mp4';
    if (type === 'AUDIO') return 'audio/mpeg';
    return 'image/jpeg';
  }

  private validateMagicBytes(buffer: Buffer, type: MediaType) {
    if (buffer.length < 4) throw new BadRequestException('File too small');
    const matches = MAGIC.some((m) => m.type === type && m.check(buffer));
    if (!matches) {
      throw new BadRequestException('File content does not match declared type');
    }
  }
}
