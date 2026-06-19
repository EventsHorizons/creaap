import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class PrepareLoginDto {
  @IsEmail()
  email!: string;

  @IsOptional()
  @IsString()
  @MinLength(8)
  password?: string;
}
