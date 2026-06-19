import { IsEmail, IsOptional, IsString } from 'class-validator';
import { RegisterDto } from '../../auth/dto/auth.dto';

export class SupabaseRegisterDto extends RegisterDto {
  /** Where Supabase redirects after email confirmation (deep link or web URL). */
  @IsOptional()
  @IsString()
  redirectTo?: string;
}

export class SupabaseEmailActionDto {
  @IsEmail()
  email!: string;

  @IsOptional()
  @IsString()
  redirectTo?: string;
}
