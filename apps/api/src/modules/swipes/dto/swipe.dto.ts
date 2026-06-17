import { IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { SwipeDirection, SwipeTargetType } from '@prisma/client';

export class CreateSwipeDto {
  @IsString()
  targetId!: string;

  @IsEnum(SwipeTargetType)
  targetType!: SwipeTargetType;

  @IsEnum(SwipeDirection)
  direction!: SwipeDirection;

  @IsOptional()
  @IsInt()
  @Min(0)
  dwellMs?: number;
}
