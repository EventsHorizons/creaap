import { IsObject, IsOptional } from 'class-validator';

/** PATCH body — partial CreativeIntent / CreativeDNA fields. */
export class UpdateCreativeIntentDto {
  @IsOptional()
  @IsObject()
  intent?: Record<string, unknown>;
}
