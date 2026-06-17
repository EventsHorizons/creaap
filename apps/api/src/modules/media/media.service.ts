import {
  Injectable,
  BadRequestException,
  PayloadTooLargeException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MediaType } from '@prisma/client';
import { randomUUID } from 'crypto';
import { existsSync, mkdirSync } from 'fs';
import { join, extname } from 'path';
import { prisma } from '../../prisma/prisma.service';

const MAX_SIZE = 50 * 1024 * 1024; // 50MB
const ALLOWED = {
  image: ['.jpg', '.jpeg', '.png', '.webp', '.gif'],
  video: ['.mp4', '.mov', '.webm'],
  audio: ['.mp3', '.wav', '.m4a'],
};

const MAGIC: Array<{ type: MediaType; check: (buf: Buffer) => boolean }> = [
  { type: 'IMAGE', check: (b) => b[0] === 0xff && b[1] === 0xd8 },
  { type: 'IMAGE', check: (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 },
  { type: 'IMAGE', check: (b) => b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 },
  { type: 'IMAGE', check: (b) => b.length > 12 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50 },
  { type: 'VIDEO', check: (b) => b.length > 8 && b[4] === 0x66 && b[5] === 0x74 && b[6] === 0x79 && b[7] === 0x70 },
  { type: 'AUDIO', check: (b) => b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33 },
  { type: 'AUDIO', check: (b) => b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 },
];

@Injectable()
export class MediaService {
  private uploadDir: string;
  private baseUrl: string;

  constructor(private config: ConfigService) {
    this.uploadDir = join(process.cwd(), config.get('UPLOAD_DIR', 'uploads'));
    this.baseUrl = config.get('API_BASE_URL', 'http://localhost:3001');
    if (!existsSync(this.uploadDir)) {
      mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async upload(
    userId: string,
    file: Express.Multer.File,
    type?: 'IMAGE' | 'VIDEO' | 'AUDIO',
  ) {
    if (!file) throw new BadRequestException('No file provided');
    if (file.size > MAX_SIZE) throw new PayloadTooLargeException('File too large');

    const ext = extname(file.originalname).toLowerCase();
    const mediaType = type ?? this.detectType(ext);
    this.validateExt(ext, mediaType);
    this.validateMagicBytes(file.buffer, mediaType);

    if (!file.mimetype || file.mimetype === 'application/octet-stream') {
      throw new BadRequestException('Invalid MIME type');
    }

    const filename = `${randomUUID()}${ext}`;
    const fs = await import('fs/promises');
    await fs.writeFile(join(this.uploadDir, filename), file.buffer);

    const url = `${this.baseUrl}/uploads/${filename}`;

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

  private validateExt(ext: string, type: MediaType) {
    const map: Record<MediaType, string[]> = {
      IMAGE: ALLOWED.image,
      VIDEO: ALLOWED.video,
      AUDIO: ALLOWED.audio,
    };
    if (!map[type].includes(ext)) {
      throw new BadRequestException(`Invalid file type ${ext} for ${type}`);
    }
  }

  private validateMagicBytes(buffer: Buffer, type: MediaType) {
    if (buffer.length < 4) throw new BadRequestException('File too small');
    const matches = MAGIC.some((m) => m.type === type && m.check(buffer));
    if (!matches) {
      throw new BadRequestException('File content does not match declared type');
    }
  }
}
