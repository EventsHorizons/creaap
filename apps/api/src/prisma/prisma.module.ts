import { Global, Module } from '@nestjs/common';

@Global()
@Module({})
export class PrismaModule {}

export { prisma } from './prisma.service';
