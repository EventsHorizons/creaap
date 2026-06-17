import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';

@Injectable()
export class StorageService {
  private readonly logger = new Logger(StorageService.name);
  private readonly uploadDir: string;
  private readonly baseUrl: string;

  constructor(private config: ConfigService) {
    this.uploadDir = join(process.cwd(), config.get('UPLOAD_DIR', 'uploads'));
    this.baseUrl = config.get('API_BASE_URL', 'http://localhost:3001');
    if (!existsSync(this.uploadDir)) {
      mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async save(filename: string, buffer: Buffer, contentType: string): Promise<string> {
    const bucket = this.config.get<string>('S3_BUCKET');
    if (bucket) {
      return this.saveToS3(bucket, filename, buffer, contentType);
    }
    return this.saveLocal(filename, buffer);
  }

  private async saveLocal(filename: string, buffer: Buffer): Promise<string> {
    const fs = await import('fs/promises');
    await fs.writeFile(join(this.uploadDir, filename), buffer);
    return `${this.baseUrl}/uploads/${filename}`;
  }

  private async saveToS3(
    bucket: string,
    key: string,
    buffer: Buffer,
    contentType: string,
  ): Promise<string> {
    const region = this.config.get('S3_REGION', 'auto');
    const endpoint = this.config.get<string>('S3_ENDPOINT');
    const accessKeyId = this.config.get<string>('S3_ACCESS_KEY_ID');
    const secretAccessKey = this.config.get<string>('S3_SECRET_ACCESS_KEY');
    const publicBase = this.config.get<string>('S3_PUBLIC_URL');

    if (!accessKeyId || !secretAccessKey) {
      this.logger.warn('S3_BUCKET set but credentials missing; falling back to local storage');
      return this.saveLocal(key, buffer);
    }

    const { S3Client, PutObjectCommand } = await import('@aws-sdk/client-s3');
    const client = new S3Client({
      region,
      endpoint: endpoint || undefined,
      credentials: { accessKeyId, secretAccessKey },
      forcePathStyle: !!endpoint,
    });

    await client.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: buffer,
        ContentType: contentType,
      }),
    );

    if (publicBase) {
      return `${publicBase.replace(/\/$/, '')}/${key}`;
    }
    if (endpoint) {
      return `${endpoint.replace(/\/$/, '')}/${bucket}/${key}`;
    }
    return `https://${bucket}.s3.${region}.amazonaws.com/${key}`;
  }
}
