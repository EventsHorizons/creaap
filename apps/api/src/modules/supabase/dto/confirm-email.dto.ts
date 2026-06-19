import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class ConfirmEmailDto {
  @IsEmail()
  email!: string;

  @IsOptional()
  @IsString()
  @MinLength(8)
  password?: string;
}
