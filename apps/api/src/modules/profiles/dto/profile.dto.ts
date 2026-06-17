import {
  IsString,
  IsOptional,
  IsArray,
  MaxLength,
  MinLength,
  Matches,
  IsBoolean,
  IsIn,
} from 'class-validator';

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  displayName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(300)
  bio?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  location?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  disciplines?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  skills?: string[];

  @IsOptional()
  @IsString()
  avatarUrl?: string;

  @IsOptional()
  @IsString()
  coverUrl?: string;

  @IsOptional()
  @IsString()
  introVideoUrl?: string;

  @IsOptional()
  @IsIn(['PUBLIC', 'PRIVATE', 'UNLISTED'])
  visibility?: 'PUBLIC' | 'PRIVATE' | 'UNLISTED';

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  goals?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  interests?: string[];
}

export class OnboardingDto {
  @IsArray()
  @IsString({ each: true })
  disciplines!: string[];

  @IsArray()
  @IsString({ each: true })
  interests!: string[];

  @IsArray()
  @IsString({ each: true })
  goals!: string[];

  @IsArray()
  @IsString({ each: true })
  preferredFormats!: string[];

  @IsOptional()
  @IsString()
  @MinLength(2)
  displayName?: string;

  @IsOptional()
  @IsString()
  @MinLength(3)
  @MaxLength(30)
  @Matches(/^[a-z0-9_]+$/)
  username?: string;

  @IsOptional()
  @IsString()
  @MaxLength(300)
  bio?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  location?: string;

  @IsOptional()
  @IsString()
  avatarUrl?: string;
}

export class CompleteOnboardingDto extends OnboardingDto {
  @IsBoolean()
  completed!: boolean;
}
