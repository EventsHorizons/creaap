import { IsEnum, IsIn, IsOptional, IsString, MaxLength } from 'class-validator';
import { ReportReason } from '@prisma/client';

export class CreateReportDto {
  @IsString()
  @IsIn(['PROFILE', 'POST', 'USER', 'SUPPORT', 'profile', 'post', 'user', 'support'])
  targetType!: string;

  @IsString()
  targetId!: string;

  @IsEnum(ReportReason)
  reason!: ReportReason;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  details?: string;
}
